import { create } from 'zustand'
import img1 from '../../../assets/image/image.png'

export const countstore = create((set) => ({
    list: [
        {
            id: 100,
            name: "Macbook Pro 2024",
            des: "High-performance laptop for professionals",
            ram: "16GB",
            cpu: "Apple M2 Pro",
            price: 1999,
            img: img1,
            wishlist: false
        },
        {
            id: 200,
            name: "Macbook Air 2024",
            des: "Ultra-portable laptop with exceptional performance",
            ram: "8GB",
            cpu: "Apple M2",
            price: 999,
            img: img1,
            wishlist: true
        },
        {
            id: 300,
            name: "Macbook Mini 2024",
            des: "Compact and powerful laptop for everyday use",
            ram: "8GB",
            cpu: "Apple M2",
            price: 599,
            img: img1,   //  FIXED: img → img1
            wishlist: false
        },
        {
            id: 400,
            name: "Macbook Pro 2023",
            des: "Professional-grade laptop for demanding tasks",
            ram: "16GB",
            cpu: "Apple M1 Pro",
            price: 1799,
            img: img1,
            wishlist: true
        },
        {
            id: 500,
            name: "Macbook Air 2023",
            des: "Lightweight laptop with impressive performance",
            ram: "8GB",
            cpu: "Apple M1",
            price: 899,
            img: img1,
            wishlist: false
        },
        {
            id: 600,
            name: "Macbook Mini 2023",
            des: "Compact and versatile laptop for everyday use",
            ram: "8GB",
            cpu: "Apple M1",
            price: 499,
            img: img1,
            wishlist: true
        },
        {
            id: 700,
            name: "Macbook Pro 2022",
            des: "Powerful laptop for professionals and creatives",
            ram: "16GB",
            cpu: "Apple M1 Pro",
            price: 1699,
            img: img1,
            wishlist: false
        },
        {
            id: 800,
            name: "Macbook Air 2022",
            des: "Sleek and lightweight laptop for everyday use",
            ram: "8GB",
            cpu: "Apple M1",
            price: 899,
            img: img1,
            wishlist: true
        },
        {
            id: 900,
            name: "Macbook Mini 2022",
            des: "Compact and efficient laptop for everyday tasks",
            ram: "8GB",
            cpu: "Apple M1",
            price: 499,
            img: img1,
            wishlist: false
        },
        {
            id: 1000,
            name: "Macbook Pro 2021",
            des: "High-performance laptop for professionals and creatives",
            ram: "16GB",
            cpu: "Apple M1 Pro",
            price: 1499,
            img: img1,
            wishlist: false
        }
    ],

    // ✅ Toggle wishlist function
    toggleWishlist: (id) =>
        set((state) => ({
            list: state.list.map((item) =>
                item.id === id ? { ...item, wishlist: !item.wishlist } : item
            )
        })),

    loadin: false
}))