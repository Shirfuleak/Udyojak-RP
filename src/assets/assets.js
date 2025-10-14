import basket_icon from './basket_icon.png'
import logo from './logo.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'
import menu_9 from './Chaha.jpg'
import menu_10 from './boost.png' 
import menu_11 from './cofee.png'
import menu_12 from './maggie.png' 
import menu_13 from './coldrinks.png'
import menu_14 from './ice-cream.png'
import menu_15 from './breakfast.png'

import food_1 from './food_1.png'
import food_2 from './food_2.png'
import food_3 from './food_3.png'
import food_4 from './food_4.png'
import food_5 from './food_5.png'
import food_6 from './food_6.png'
import food_7 from './food_7.png'
import food_8 from './food_8.png'
import food_9 from './food_9.png'
import food_10 from './food_10.png'
import food_11 from './food_11.png'
import food_12 from './food_12.png'
import food_13 from './food_13.png'
import food_14 from './food_14.png'
import food_15 from './food_15.png'
import food_16 from './food_16.png'
import food_17 from './food_17.png'
import food_18 from './food_18.png'
import food_19 from './food_19.png'
import food_20 from './food_20.png'
import food_21 from './food_21.png'
import food_22 from './food_22.png'
import food_23 from './food_23.png'
import food_24 from './food_24.png'
import food_25 from './food_25.png'
import food_26 from './food_26.png'
import food_27 from './food_27.png'
import food_28 from './food_28.png'
import food_29 from './food_29.png'
import food_30 from './food_30.png'
import food_31 from './food_31.png'
import food_32 from './food_32.png'
import food_33 from './Chaha.jpg'

import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'

export const assets = {
    logo,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    cross_icon,
    selector_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    parcel_icon
}

export const menu_list = [
    {
        menu_name: "Tea",
        menu_image: menu_9
    },
    {
        menu_name: "Cofee",
        menu_image: menu_11
    },
    {
        menu_name: "Boost",
        menu_image: menu_10
    },
    {
        menu_name: "Maggie",
        menu_image: menu_12
    },
    {
        menu_name: "Coldrinks",
        menu_image: menu_13
    },
    {
        menu_name: "Ice Cream",
        menu_image: menu_14
    },
    {
        menu_name: "Breakfast",
        menu_image: menu_15
    },
]

export const food_list = [
    // 🫖 Tea
    {
        _id: "34",
        name: "Tea",
        image: food_33,
        price: 12,
        description: "Aromatic Indian masala tea brewed with spices for a refreshing taste.",
        category: "Tea"
    },
    {
        _id: "35",
        name: "Jumbo Tea",
        image: food_33,
        price: 20,
        description: "Healthy and soothing green tea rich in antioxidants.",
        category: "Tea"
    },
    {
        _id: "36",
        name: "Black Tea",
        image: food_33,
        price: 20,
        description: "Tangy lemon-flavored tea perfect for detox and relaxation.",
        category: "Tea"
    },

    // ☕ Coffee
    {
        _id: "37",
        name: "Black Coffee",
        // image: food_1,
        image:menu_11,
        price: 20,
        description: "Strong black coffee with a bold and rich aroma.",
        category: "Cofee"
    },
    {
        _id: "38",
        name: "Cold Coffee",
        image:menu_11,
        price: 30,
        description: "Iced cold coffee blended with milk and chocolate syrup.",
        category: "Cofee"
    },
    {
        _id: "39",
        name: "Cappuccino",
        image:menu_11,
        price: 35,
        description: "Creamy cappuccino topped with foamed milk and cocoa dust.",
        category: "Cofee"
    },

    // 🥛 Boost
    {
        _id: "40",
        name: "Hot Boost",
        image: food_1,
        price: 25,
        description: "Classic hot Boost drink that gives you energy instantly.",
        category: "Boost"
    },
    {
        _id: "41",
        name: "Cold Boost Shake",
        image: food_1,
        price: 30,
        description: "Chilled chocolate Boost shake, rich and creamy.",
        category: "Boost"
    },
    {
        _id: "42",
        name: "Boost with Milk",
        image: food_1,
        price: 35,
        description: "Energy-packed Boost mixed with fresh milk.",
        category: "Boost"
    },

    // 🍜 Maggie
    {
        _id: "43",
        name: "Plain Maggi",
        image: food_1,
        price: 30,
        description: "Classic Maggi noodles cooked to perfection.",
        category: "Maggie"
    },
    {
        _id: "44",
        name: "Masala Maggi",
        image: food_1,
        price: 40,
        description: "Spicy and flavorful masala Maggi loved by everyone.",
        category: "Maggie"
    },
    {
        _id: "45",
        name: "Cheese Maggi",
        image: food_1,
        price: 50,
        description: "Delicious Maggi topped with melted cheese.",
        category: "Maggie"
    },

    // 🥤 Coldrinks
    {
        _id: "46",
        name: "Coca-Cola",
        image: food_1,
        price: 20,
        description: "Chilled Coca-Cola for instant refreshment.",
        category: "Coldrinks"
    },
    {
        _id: "47",
        name: "Pepsi",
        image: food_1,
        price: 20,
        description: "Classic Pepsi with a bold and fizzy flavor.",
        category: "Coldrinks"
    },
    {
        _id: "48",
        name: "Sprite",
        image: food_1,
        price: 20,
        description: "Refreshing lemon-lime flavored cold drink.",
        category: "Coldrinks"
    },

    // 🍦 Ice Cream
    {
        _id: "49",
        name: "Vanilla Ice Cream",
        image: food_1,
        price: 40,
        description: "Classic vanilla ice cream with rich creamy texture.",
        category: "Ice Cream"
    },
    {
        _id: "50",
        name: "Chocolate Ice Cream",
        image: food_1,
        price: 45,
        description: "Smooth chocolate ice cream for a sweet indulgence.",
        category: "Ice Cream"
    },
    {
        _id: "51",
        name: "Strawberry Ice Cream",
        image: food_1,
        price: 45,
        description: "Delicious strawberry ice cream made from real fruit pulp.",
        category: "Ice Cream"
    },

    // 🍳 Breakfast
    {
        _id: "52",
        name: "Poha",
        image: food_1,
        price: 25,
        description: "Light and fluffy poha garnished with lemon and coriander.",
        category: "Breakfast"
    },
    {
        _id: "53",
        name: "Upma",
        image: food_1,
        price: 30,
        description: "South Indian style upma made from semolina and veggies.",
        category: "Breakfast"
    },
    {
        _id: "54",
        name: "Sandwich",
        image: food_1,
        price: 40,
        description: "Crispy grilled sandwich filled with veggies and cheese.",
        category: "Breakfast"
    }


]
