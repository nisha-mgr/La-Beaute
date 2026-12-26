from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import status
from .permissions import IsCustomer, IsVendor, IsAdmin, IsApprovedVendor
from .serializers import CustomerRegistrationSerializer, VendorRegistrationSerializer
from .models import User, ServiceCategory, Service


@api_view(['POST'])
@permission_classes([AllowAny])
def customer_register(request):

    serializer = CustomerRegistrationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Customer registered successfully!"},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def vendor_register(request):

    serializer = VendorRegistrationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Vendor registered successfully!"},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def user_login(request):

    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None:

        refresh = RefreshToken.for_user(user)

        return Response({
            'message': 'Login successful!',
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'username': user.username,
            'role': user.role
        }, status=status.HTTP_200_OK)

    return Response(
        {'error': 'Invalid username or password'},
        status=status.HTTP_401_UNAUTHORIZED
    )



@api_view(['GET'])
@permission_classes([IsAdmin])
def pending_vendors(request):

    vendors = User.objects.filter(
        role='VENDOR',
        status='PENDING'
    )

    vendor_list = []

    for vendor in vendors:
        vendor_list.append({
            'id': vendor.id,
            'username': vendor.username,
            'email': vendor.email,
            'phone': vendor.phone,
            'shop_name': vendor.shop_name,
            'shop_address': vendor.shop_address,
            'registration_number': vendor.registration_number,
            'status': vendor.status,
        })

    return Response(vendor_list, status=status.HTTP_200_OK)



@api_view(['POST'])
@permission_classes([IsAdmin])
def update_vendor_status(request, vendor_id):

    try:
        vendor = User.objects.get(
            id=vendor_id,
            role='VENDOR'
        )
    except User.DoesNotExist:
        return Response(
            {'error': 'Vendor not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    new_status = request.data.get('status')
    remarks = request.data.get('approval_remarks', '')

    if new_status not in ['APPROVED', 'REJECTED']:
        return Response(
            {'error': 'Invalid status'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if new_status == 'REJECTED' and not remarks.strip():
        return Response(
            {'error': 'Remarks are required when rejecting a vendor'},
            status=status.HTTP_400_BAD_REQUEST
        )

    vendor.status = new_status
    vendor.approval_remarks = remarks
    vendor.save()

    return Response({
        'message': f'Vendor {new_status.lower()} successfully!',
        'vendor': vendor.username,
        'status': vendor.status,
        'approval_remarks': vendor.approval_remarks
    }, status=status.HTTP_200_OK)




@api_view(['POST'])
@permission_classes([IsAdmin])
def add_service_category(request):

    category_name = request.data.get('category_name')
    description = request.data.get('description', '')

    if not category_name:
        return Response(
            {'error': 'Category name is required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    category = ServiceCategory.objects.create(
        category_name=category_name,
        description=description
    )

    return Response({
        'message': 'Service category added successfully!',
        'category_id': category.category_id,
        'category_name': category.category_name
    }, status=status.HTTP_201_CREATED)




@api_view(['GET'])
@permission_classes([AllowAny])
def view_service_categories(request):

    categories = ServiceCategory.objects.all()

    category_list = []

    for category in categories:
        category_list.append({
            'category_id': category.category_id,
            'category_name': category.category_name,
            'description': category.description
        })

    return Response(category_list, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsAdmin])
def add_service(request):

    category_id = request.data.get('category_id')

    try:
        category = ServiceCategory.objects.get(
            category_id=category_id
        )
    except ServiceCategory.DoesNotExist:
        return Response(
            {'error': 'Category not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    service = Service.objects.create(
        category=category,
        service_name=request.data.get('service_name'),
        description=request.data.get('description', ''),
        price=request.data.get('price'),
        duration=request.data.get('duration'),
        status='active'
    )

    return Response({
        'message': 'Service added successfully!',
        'service_id': service.service_id,
        'service_name': service.service_name,
        'category': category.category_name,
        'price': service.price,
        'duration': service.duration
    }, status=status.HTTP_201_CREATED)




@api_view(['GET'])
@permission_classes([AllowAny])
def view_services(request):

    services = Service.objects.filter(status='active')

    service_list = []

    for service in services:
        service_list.append({
            'service_id': service.service_id,
            'category': service.category.category_name,
            'service_name': service.service_name,
            'description': service.description,
            'price': service.price,
            'duration': service.duration,
            'status': service.status
        })

    return Response(service_list, status=status.HTTP_200_OK)


@api_view(['PUT'])
@permission_classes([IsAdmin])
def update_service(request, service_id):

    try:
        service = Service.objects.get(service_id=service_id)
    except Service.DoesNotExist:
        return Response(
            {'error': 'Service not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    service_name = request.data.get('service_name')
    description = request.data.get('description')
    price = request.data.get('price')
    duration = request.data.get('duration')
    category_id = request.data.get('category_id')

    if service_name:
        service.service_name = service_name

    if description is not None:
        service.description = description

    if price is not None:
        service.price = price

    if duration is not None:
        service.duration = duration

    if category_id is not None:
        try:
            category = ServiceCategory.objects.get(category_id=category_id)
            service.category = category
        except ServiceCategory.DoesNotExist:
            return Response(
                {'error': 'Category not found'},
                status=status.HTTP_404_NOT_FOUND
            )

    service.save()

    return Response({
        'message': 'Service updated successfully!',
        'service_id': service.service_id,
        'service_name': service.service_name,
        'description': service.description,
        'price': service.price,
        'duration': service.duration,
        'category': service.category.category_name
    }, status=status.HTTP_200_OK)



@api_view(['DELETE'])
@permission_classes([IsAdmin])
def delete_service(request, service_id):

    try:
        service = Service.objects.get(service_id=service_id)
    except Service.DoesNotExist:
        return Response(
            {'error': 'Service not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    service.delete()

    return Response(
        {'message': 'Service deleted successfully!'},
        status=status.HTTP_200_OK
    )

    
@api_view(['GET'])
@permission_classes([IsCustomer])
def customer_dashboard(request):
    return Response({
        "message": "Welcome to Customer Dashboard!"
    })


@api_view(['GET'])
@permission_classes([IsApprovedVendor])
def vendor_dashboard(request):
    return Response({
        "message": "Welcome to Vendor Dashboard!"
    })


@api_view(['GET'])
@permission_classes([IsAdmin])
def admin_dashboard(request):
    return Response({
        "message": "Welcome to Admin Dashboard!"
    })
