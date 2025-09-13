import mongoose from 'mongoose';
import Payment from '../models/paymentSchema.js';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

const createOrder = async (req, res) => {
  try {
    const { courseId, amount } = req.body;
    const userId = req.user.id; // From auth middleware

    // Parse courseId to number
    const numericCourseId = parseInt(courseId, 10);
    if (isNaN(numericCourseId)) {
      return res.status(400).json({
        message: 'Invalid course ID format',
        receivedId: courseId
      });
    }

    // Check if user is already enrolled in this course
    const Enrollment = mongoose.model('Enrollment');
    const existingEnrollment = await Enrollment.findOne({
      userId: userId,
      courseIds: { $in: [numericCourseId] }
    });
    
    console.log('Checking enrollment:', {
      userId,
      courseId: numericCourseId,
      existingEnrollment: !!existingEnrollment
    });

    if (existingEnrollment) {
      return res.status(400).json({
        message: 'You are already enrolled in this course',
        enrollmentId: existingEnrollment._id
      });
    }

    console.log('Create Order Request:', {
      courseId: numericCourseId,
      amount,
      userId
    });

        const options = {
      amount: Math.round(amount * 100), // Razorpay amount in paise, rounded to ensure whole number
      currency: 'INR',
      receipt: `receipt_${new Date().getTime()}`,
      payment_capture: 1,
      notes: {
        purpose: 'Course Enrollment'
      }
    };

    const order = await razorpay.orders.create(options);

    res.json({
      orderId: order.id,
      amount: amount,
      currency: 'INR',
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Error creating payment order' });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      courseId,
      amount
    } = req.body;

    console.log('Verification Request:', {
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      signature: razorpay_signature,
      courseId,
      amount
    });

    const userId = req.user.id; // From auth middleware

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      console.error('Missing required payment verification parameters');
      return res.status(400).json({ 
        message: 'Missing payment verification parameters',
        received: { razorpay_payment_id, razorpay_order_id, razorpay_signature }
      });
    }

    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest('hex');

    console.log('Signature Verification:', {
      expected: expectedSign,
      received: razorpay_signature
    });

    if (razorpay_signature !== expectedSign) {
      console.error('Signature verification failed');
      return res.status(400).json({ message: 'Invalid signature' });
    }

    try {
      // Verify payment status with Razorpay
      const paymentVerification = await razorpay.payments.fetch(razorpay_payment_id);
      console.log('Razorpay payment verification:', paymentVerification);

      if (paymentVerification.status !== 'captured') {
        console.error('Payment not captured:', paymentVerification);
        return res.status(400).json({
          message: `Payment not captured. Status: ${paymentVerification.status}`,
          details: paymentVerification
        });
      }

      // Parse courseId to ensure it's a number
      const numericCourseId = parseInt(courseId, 10);
      if (isNaN(numericCourseId)) {
        console.error('Invalid course ID format:', courseId);
        return res.status(400).json({
          message: 'Invalid course ID format',
          receivedId: courseId
        });
      }

      console.log('Processing payment for course ID:', numericCourseId);

      // Create payment record
      const payment = new Payment({
        userId,
        courseId: numericCourseId,  // Store the numeric ID
        orderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpayOrderId: razorpay_order_id,
        razorpaySignature: razorpay_signature,
        amount,
        status: 'completed'
      });

      await payment.save();
      console.log('Payment record saved:', payment);

      // Create enrollment record
      const Enrollment = mongoose.model('Enrollment');
      const enrollment = new Enrollment({
        userId: userId,
        courseIds: [numericCourseId],
        enrolledAt: new Date(),
        status: 'active',
        price: amount,
        currency: 'INR',
        paymentStatus: 'paid',
        paymentMethod: 'razorpay',
        transactionId: razorpay_payment_id,
        paymentDate: new Date()
      });

      const savedEnrollment = await enrollment.save();
      console.log('Enrollment record created:', JSON.stringify(savedEnrollment, null, 2));

      // Verify the enrollment was created by fetching it
      const verifyEnrollment = await Enrollment.findById(savedEnrollment._id)
        .populate('userId')
        .populate({
          path: 'courseIds',
          select: 'title description thumbnail category'
        });
      console.log('Verified enrollment after creation:', JSON.stringify(verifyEnrollment, null, 2));

      res.json({
        message: 'Payment verified successfully',
        paymentId: payment._id,
        enrollmentId: savedEnrollment._id,
        status: 'success'
      });
    } catch (dbError) {
      console.error('Database error while saving payment:', dbError);
      res.status(500).json({ 
        message: 'Error saving payment details',
        error: dbError.message
      });
    }
  } catch (error) {
    console.error('Error in payment verification:', error);
    res.status(500).json({ 
      message: 'Error verifying payment',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

const getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const payment = await Payment.findById(paymentId);
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json({
      status: payment.status,
      amount: payment.amount,
      createdAt: payment.createdAt
    });
  } catch (error) {
    console.error('Error getting payment status:', error);
    res.status(500).json({ message: 'Error getting payment status' });
  }
};

export { createOrder, verifyPayment, getPaymentStatus };
