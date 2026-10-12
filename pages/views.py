from django.shortcuts import render


def home(request):
    return render(request, "base.html")


def about(request):
    return render(request, "base.html")


def dashboard(request):
    return render(request, "base.html")
