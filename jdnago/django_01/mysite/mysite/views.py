
from django.shortcuts import render


def home(request):

    products = [
        {
            "name": "AirBeat Wireless Earbuds",
            "price": 2499,
            "image": "earbuds.jpg",
            "sale": True,
        },
        {
            "name": "ProSound Headphones",
            "price": 3999,
            "image": "headphones.jpg",
            "sale": False,
        },
        {
            "name": "Fast Charge Adapter",
            "price": 1299,
            "image": "charger.jpg",
            "sale": True,
        },
        {
            "name": "PowerMax 20000mAh",
            "price": 4499,
            "image": "powerbank.jpg",
            "sale": False,
        },
        {
            "name": "Classic Phone Case",
            "price": 899,
            "image": "phonecase.jpg",
            "sale": False,
        },
        {
            "name": "FitTrack Smart Watch",
            "price": 5499,
            "image": "smartwatch.jpg",
            "sale": True,
        },
        {
            "name": "Type-C Fast Cable",
            "price": 499,
            "image": "cable.jpg",
            "sale": False,
        },
        {
            "name": "Mini Bluetooth Speaker",
            "price": 2199,
            "image": "speaker.jpg",
            "sale": False,
        },
        {
            "name": "Adjustable Phone Stand",
            "price": 799,
            "image": "stand.jpg",
            "sale": False,
        },
        {
            "name": "Wireless Mouse",
            "price": 1499,
            "image": "mouse.jpg",
            "sale": True,
        },
        {
            "name": "Car Phone Holder",
            "price": 1099,
            "image": "holder.jpg",
            "sale": False,
        },
        {
            "name": "Screen Protector",
            "price": 599,
            "image": "glass.jpg",
            "sale": False,
        },
    ]

    return render(request, "index.html", {"products": products})

def product(request):
    return render(request, "product.html")


def cart(request):
    return render(request, "cart.html")


def checkout(request):
    return render(request, "checkout.html")

