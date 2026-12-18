from django.contrib import admin

# Register your models here.
from .models import Category, Food, SiteInfo, Order, Sharh
admin.site.register(Category)
admin.site.register(Food)
admin.site.register(SiteInfo)
admin.site.register(Order)
admin.site.register(Sharh)
