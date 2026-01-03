from django.urls import path
from . import views

urlpatterns = [
    path('', views.frontend),
     path('add-expense/', views.add_expense),
     path('expenses/', views.get_expenses),
     path("delete-expense/<int:expense_id>/", views.delete_expense),
]
