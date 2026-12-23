
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import (
    User,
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


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'username',
        'email',
        'role',
        'phone',
        'shop_name',
        'status',
        'is_active',
    )

    list_filter = ('role', 'status', 'is_active')

    search_fields = ('username', 'email', 'shop_name')

    fieldsets = UserAdmin.fieldsets + (
        ('Additional Information', {
            'fields': (
                'role',
                'phone',
                'shop_name',
                'shop_address',
                'registration_number',
                'status',
            )
        }),
    )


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
