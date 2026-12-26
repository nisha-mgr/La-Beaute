from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.customer_register, name='customer_register'),
    path('vendor-register/', views.vendor_register, name='vendor_register'),
    path('login/', views.user_login, name='user_login'),
    path('customer-dashboard/', views.customer_dashboard),
    path('vendor-dashboard/', views.vendor_dashboard),
    path('admin-dashboard/', views.admin_dashboard),
    path('pending-vendors/', views.pending_vendors),
    path('update-vendor-status/<int:vendor_id>/', views.update_vendor_status),
    path('add-service-category/', views.add_service_category),
    path('service-categories/', views.view_service_categories),
    path('add-service/', views.add_service),
    path('services/', views.view_services),
    path('update-service/<int:service_id>/', views.update_service),
    path('delete-service/<int:service_id>/', views.delete_service),
]