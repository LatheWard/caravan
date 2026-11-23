from django.db import models
from rest_framework import serializers
from .models import VendibleType


class VendibleSerializer(serializers.Serializer):
    title = serializers.CharField(max_length=100)
    description = serializers.CharField(max_length=300)
    price = serializers.DecimalField(max_digits=6, decimal_places=2)
    category = serializers.ChoiceField(choices=VendibleType.choices)
    ## lister user ?

    ## validation for data
