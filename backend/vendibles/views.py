from rest_framework import (
    serializers,
    viewsets,
    mixins,
)

from django.shortcuts import render, get_object_or_404
from .models import Vendible
from .serializers import VendibleSerializer


class VendibleViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Vendible.objects.all()
    serializer_class = VendibleSerializer
    permission_classes = []


def VendibleDetailView(request):
    return render(request, "base.html")
