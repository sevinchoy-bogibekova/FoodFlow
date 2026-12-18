from django.db import models

# Create your models here.

class Category(models.Model):
    category_name = models.CharField(max_length=150)
    category_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.category_name

class Food(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    img = models.ImageField(upload_to='food',blank=True)
    name = models.CharField(max_length=200)
    price = models.IntegerField()

    def __str__(self):
        return self.name
    

class SiteInfo(models.Model):
    ism = models.CharField(max_length=150)
    raqam = models.CharField(max_length=200)
    manzil = models.CharField(max_length=250)

    def __str__(self):
        return self.ism

class Order(models.Model):
    name = models.CharField(max_length=150)
    order = models.CharField(max_length=200)
    date = models.DateField(auto_now_add=True)
    address = models.TextField()
    number = models.CharField(max_length=200)
    price = models.IntegerField()

    def __str__(self):
        return self.name
    
class Sharh(models.Model):
    ism = models.CharField(max_length=150)
    matn = models.TextField()

    def __str__(self):
        return self.ism