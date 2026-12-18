from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages

# Create your views here.
from .models import Category, Food, SiteInfo, Order,Sharh

def index(request):

    if request.method == 'POST':
        name = request.POST.get('name')
        order = request.POST.get('order')
        date = request.POST.get('date')
        address = request.POST.get('address')
        number = request.POST.get('number')
        price = request.POST.get('price')
        Order.objects.create(name=name, order=order, date=date, address=address, number=number, price=price)
        return redirect('/?yuborildi=1')
    
    if request.method == 'POST':
        ism = request.POST.get('ism')
        matn = request.POST.get('matn')
        Sharh.objects.create(ism=ism, matn=matn)
        return redirect('/?yuborildi=1')

    categories = Category.objects.all()
    foods = Food.objects.all()
    info = SiteInfo.objects.first()
    # comments = Sharh.objects.all()

    context = {
        'categories':categories,
        'foods':foods,
        'info':info,
        # 'comments':comments
    }

    return render(request, 'index.html',context)

def user_login(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request,user)
            return redirect('index')
        messages.error(request, "Bunday foydalanuvchi topilmadi")
    return render(request, 'login.html')

def register(request):
    if request.method == "POST":
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        password2 = request.POST.get('password2')

        if password != password2:
            messages.error(request, "Parollar mos emas")
            return redirect('register')
        if User.objects.filter(email=email).exists():
            messages.error(request, "Bunday email allaqachon mavjud")
            return redirect('register')
        if User.objects.filter(username=username).exists():
            messages.error(request, 'Bunday username allaqachon mavjud')
        
        if len(password) < 8:
            messages.error(request,"Parol kamida 8ta belgidan iborat bo'lishi kerak")
            return redirect('register')

        User.objects.create_user(
            first_name = first_name,
            last_name = last_name,
            email = email,
            username = username,
            password = password
        )
        messages.success(request, "Muvaffaqiyatli ro'yxatdan o'tdingiz")
        return redirect('user_login')
    return render(request, 'register.html')
