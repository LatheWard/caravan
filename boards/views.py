from django.shortcuts import render


def list_view(request):
    return render(request, "base.html")


def detail_view(request):
    return render(request, "base.html")
