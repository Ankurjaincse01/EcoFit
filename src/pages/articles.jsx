import React from 'react'

const articles = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
  <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
    <div className="flex flex-wrap justify-between gap-3 p-4"><p className="text-[#121712] tracking-light text-[32px] font-bold leading-tight min-w-72">Articles</p></div>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      <div className="flex flex-col gap-3 pb-3">
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAhJGaCY2Kbyd8ji7OZLzhQ4cXDmk01bxJQNQVXisZi0yoQPIPtp7KTE3OVOjEVBbM82wBbRH8evc5hWIqM5oFHvBKNmpYyVpK3og7jkJZPN8USlmJ2IhEKlEIXXAp3TLUfsV01fmGWRUzM4_GpkfPC1QtSzozZymFPfW7tmzIXiDGHy3h6sqLSpQy7nlPVu_l6ypFEcx_Qx5GLPOrhDU2RcBk1G0MzD0VcLn9uoAKrdj08LOhl-YKztkQCvnzddy4kTxOztDY7pun0")'}} />
        <div>
          <p className="text-[#121712] text-base font-medium leading-normal">The Power of Plant-Based Protein</p>
          <p className="text-[#658665] text-sm font-normal leading-normal">Discover how plant-based protein can help you build muscle and achieve your fitness goals.</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 pb-3">
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0Y9-GnecvYojKwEyL-FRcnwyEmXbeHohC75LWDgfMkZtuZh0triURu8qTkUKu6E94OM5dqQvuHuJTFih7zNhANkdxEuLyTkl3j1kF2IDOsg_kGJWxoOE8G4VMh3IddINU6AD5AobnJAC8pCyfDCaP8tNb_AmkVoMY8fHkWjphFIAi-QjgGp6OcZuYPYvXIqkysFTCNkG1CJH9ACbjf1Onb2MjOnDt0MO2zVgIjWEhHyg-0fRS3-6rr6hB-QvoPM29FigAKsaxx3-s")'}} />
        <div>
          <p className="text-[#121712] text-base font-medium leading-normal">Fueling Your Workouts with Vegan Foods</p>
          <p className="text-[#658665] text-sm font-normal leading-normal">Learn about the best vegan foods to fuel your workouts and optimize your performance.</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 pb-3">
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7shm6WAPphGPWAWxUfnLPOTt5DzzFnil5eB6EJ5KEZJFLEPgOv8WB9Q16OLKLrkkpgsO5KVqsFSjS55Z8s-oiU9vbzrpN8kwtfOD1iiK8udEuc8UqhDrV5GyYQgYUlwbssCycnH9kx0mGPcOmtb01RWPumyEs5MBB3zeRcbHFrzZPK4ZcjUqV1KHPCmD4sZq2orggvVBFfuwPReBqnkn5KKleC-S-YCuAFwDcReoHYswlApq7tFxLmqjZhr3bbpPeAjOjdnM_Bj9Y")'}} />
        <div>
          <p className="text-[#121712] text-base font-medium leading-normal">Veganism and Athletic Performance</p>
          <p className="text-[#658665] text-sm font-normal leading-normal">Explore the benefits of veganism for athletic performance and how it can enhance your training.</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 pb-3">
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7shm6WAPphGPWAWxUfnLPOTt5DzzFnil5eB6EJ5KEZJFLEPgOv8WB9Q16OLKLrkkpgsO5KVqsFSjS55Z8s-oiU9vbzrpN8kwtfOD1iiK8udEuc8UqhDrV5GyYQgYUlwbssCycnH9kx0mGPcOmtb01RWPumyEs5MBB3zeRcbHFrzZPK4ZcjUqV1KHPCmD4sZq2orggvVBFfuwPReBqnkn5KKleC-S-YCuAFwDcReoHYswlApq7tFxLmqjZhr3bbpPeAjOjdnM_Bj9Y")'}} />
        <div>
          <p className="text-[#121712] text-base font-medium leading-normal">The Best Vegan Supplements for Athletes</p>
          <p className="text-[#658665] text-sm font-normal leading-normal">Find out which vegan supplements can support your athletic performance and overall health.</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 pb-3">
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDNMc8mgGQsSk-ZahWN0FYbHOSPgs6KGNK_AhrleAoA707wdtYFnmJ25Xvdh5nya5eRvpk_nKtjWLN5_VvQsTemUoHUABWFf0Nn1SxOXIwBu0F79bpUDDKESZ1v5MbN7MQMNyCOOyzTJtw0pyGwNy_1O25R5LwsCl_Y_ZNxo3ozuAstV4Qvr6Tj-dNOx7yDm70gIDre4vUexlyhgPRLB-T8Yu7LPUzUwCG2gcRzzblD6VvG_lOByf1DT9Rf21wRFoAG5Q1p8ASMWgrQ")'}} />
        <div>
          <p className="text-[#121712] text-base font-medium leading-normal">Vegan Meal Prep for Busy Athletes</p>
          <p className="text-[#658665] text-sm font-normal leading-normal">Get tips and recipes for easy vegan meal prep to stay on track with your fitness goals.</p>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default articles