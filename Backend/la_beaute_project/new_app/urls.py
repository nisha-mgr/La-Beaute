from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.customer_register, name='customer_register'),
    path('vendor-register/', views.vendor_register, name='vendor_register'),
]