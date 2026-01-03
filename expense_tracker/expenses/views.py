from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse

def home(request):
    return HttpResponse("Expense Tracker Backend Running")
from django.shortcuts import render

def frontend(request):
    return render(request, "index.html")

import json
from django.http import JsonResponse
from .models import Expense
@csrf_exempt
def add_expense(request):
    if request.method == "POST":
        data = json.loads(request.body)

        amount = data.get("amount")
        category = data.get("category")

        Expense.objects.create(
            amount=amount,
            category=category
        )

        return JsonResponse({"message": "Expense added successfully"})

    return JsonResponse({"error": "Only POST method allowed"})

def get_expenses(request):
    if request.method == "GET":
        expenses = Expense.objects.all()

        data = []
        for exp in expenses:
            data.append({
                "id": exp.id,
                "amount": exp.amount,
                "category": exp.category,
                "created_at": exp.created_at
            })

        return JsonResponse(data, safe=False)

    return JsonResponse({"error": "Only GET method allowed"})
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def delete_expense(request, expense_id):
    if request.method == "POST":
        Expense.objects.filter(id=expense_id).delete()
        return JsonResponse({"message": "Deleted successfully"})

    return JsonResponse({"error": "Only POST allowed"})
