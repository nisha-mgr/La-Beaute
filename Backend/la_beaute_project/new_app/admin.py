
from django.contrib import admin

from .models import (
    User,
    Vendor,
    ServiceCategory,
    Service,
    Appointment,
    AppointmentPayment,
    ProductCategory,
    Product,
    Cart,
    CartItem,
    Order,
    OrderItem,
    OrderPayment,
)

admin.site.register(User)
admin.site.register(Vendor)
admin.site.register(ServiceCategory)
admin.site.register(Service)
admin.site.register(Appointment)
admin.site.register(AppointmentPayment)
admin.site.register(ProductCategory)
admin.site.register(Product)
admin.site.register(Cart)
admin.site.register(CartItem)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(OrderPayment)
