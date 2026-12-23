from rest_framework import serializers
from .models import User


class CustomerRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password", "phone"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            phone=validated_data.get("phone"),
        )

        user.role = "CUSTOMER"
        user.save()

        return user

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists.")

        return value




class VendorRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username', 'email', 'password', 'phone',
            'shop_name', 'shop_address',
            'registration_number'
        ]

    def create(self, validated_data):

        user = User.objects.create_user(**validated_data)

        user.role = 'VENDOR'
        user.status = 'PENDING'
        user.save()

        return user
