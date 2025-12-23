import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import FoodSchedule from "../../components/food/FoodSchedule";
import FoodTable from "../../components/food/FoodTable";
import { FaUtensils, FaCalendarAlt, FaPlus, FaChartBar } from "react-icons/fa";

const ClerkFood = () => {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState("schedule"); // 'schedule' or 'table'

  // Mock food schedule data
  const [foodSchedule, setFoodSchedule] = useState([
    {
      id: 1,
      day: "Saturday",
      mealType: "breakfast",
      menu: "Eggs, Bread, Tea, Fruit",
      time: "07:00 - 08:00 AM",
      cost: 100,
      specialDiet: false,
      notes: "Fresh juice available",
    },
    {
      id: 1,
      day: "Saturday",
      mealType: "lunch",
      menu: "Rice, Chicken Karahi, Salad, Raita",
      time: "1:00 - 2:30",
      cost: 150,
      specialDiet: false,
      notes: "Vegetarian option available",
    },
    {
      id: 1,
      day: "Saturday",
      mealType: "dinner",
      menu: "Chicken Biryani, Salad, Yogurt",
      time: "7:00 - 8:30",
      cost: 120,
      specialDiet: false,
      notes: "",
    },
    {
      id: 2,
      day: "Sunday",
      mealType: "breakfast",
      menu: "Paratha, Omelette, Tea, Fruit",
      time: "07:30 - 08:00",
      cost: 80,
      specialDiet: false,
      notes: "Special Sunday breakfast",
    },
    {
      id: 2,
      day: "Sunday",
      mealType: "lunch",
      menu: "Qabli Pulao, Salad, Kabab",
      time: "1:30 - 2:00",
      cost: 180,
      specialDiet: true,
      notes: "Traditional Afghan dish",
    },
    {
      id: 2,
      day: "Sunday",
      mealType: "dinner",
      menu: "Chicken Handi, Naan, Salad",
      time: "7:30 - 8:00",
      cost: 130,
      specialDiet: false,
      notes: "",
    },
    {
      id: 3,
      day: "Monday",
      mealType: "breakfast",
      menu: "Oatmeal, Toast, Tea, Banana",
      time: "07:00 - 08:30",
      cost: 70,
      specialDiet: true,
      notes: "Healthy breakfast option",
    },
    {
      id: 3,
      day: "Monday",
      mealType: "lunch",
      menu: "Rice, Chicken Karahi, Salad, Raita",
      time: "1:00 - 2:30",
      cost: 150,
      specialDiet: false,
      notes: "Vegetarian option available",
    },
    {
      id: 3,
      day: "Monday",
      mealType: "dinner",
      menu: "Chicken Biryani, Salad, Yogurt",
      time: "7:00 - 8:30",
      cost: 120,
      specialDiet: false,
      notes: "",
    },
    {
      id: 4,
      day: "Tuesday",
      mealType: "breakfast",
      menu: "Paratha, Omelette, Tea, Fruit",
      time: "07:30 - 09:00",
      cost: 80,
      specialDiet: false,
      notes: "Special Sunday breakfast",
    },
    {
      id: 4,
      day: "Tuesday",
      mealType: "lunch",
      menu: "Qabli Pulao, Salad, Kabab",
      time: "1:30 - 2:00",
      cost: 180,
      specialDiet: true,
      notes: "Traditional Afghan dish",
    },
    {
      id: 4,
      day: "Tuesday",
      mealType: "dinner",
      menu: "Chicken Handi, Naan, Salad",
      time: "8:30 - 9:00",
      cost: 130,
      specialDiet: false,
      notes: "",
    },
    {
      id: 5,
      day: "Wednesday",
      mealType: "breakfast",
      menu: "Oatmeal, Toast, Tea, Banana",
      time: "07:00 - 08:30",
      cost: 70,
      specialDiet: true,
      notes: "Healthy breakfast option",
    },
    {
      id: 5,
      day: "Wednesday",
      mealType: "lunch",
      menu: "Rice, Chicken Karahi, Salad, Raita",
      time: "1:00 - 2:30",
      cost: 150,
      specialDiet: false,
      notes: "Vegetarian option available",
    },
    {
      id: 5,
      day: "Wednesday",
      mealType: "dinner",
      menu: "Chicken Biryani, Salad, Yogurt",
      time: "8:00 - 9:30",
      cost: 120,
      specialDiet: false,
      notes: "",
    },
    {
      id: 6,
      day: "Thursday",
      mealType: "breakfast",
      menu: "Paratha, Omelette, Tea, Fruit",
      time: "07:30 - 09:00",
      cost: 80,
      specialDiet: false,
      notes: "Special Sunday breakfast",
    },
    {
      id: 6,
      day: "Thursday",
      mealType: "lunch",
      menu: "Qabli Pulao, Salad, Kabab",
      time: "13:30 - 15:00",
      cost: 180,
      specialDiet: true,
      notes: "Traditional Afghan dish",
    },
    {
      id: 6,
      day: "Thursday",
      mealType: "dinner",
      menu: "Chicken Handi, Naan, Salad",
      time: "8:00 - 9:00",
      cost: 130,
      specialDiet: false,
      notes: "",
    },
    {
      id: 7,
      day: "Friday",
      mealType: "breakfast",
      menu: "Oatmeal, Toast, Tea, Banana",
      time: "07:00 - 08:30",
      cost: 70,
      specialDiet: true,
      notes: "Healthy breakfast option",
    },
    {
      id: 7,
      day: "Friday",
      mealType: "lunch",
      menu: "Rice, Chicken Karahi, Salad, Raita",
      time: "1:00 - 2:30",
      cost: 150,
      specialDiet: false,
      notes: "Vegetarian option available",
    },
    {
      id: 7,
      day: "Friday",
      mealType: "dinner",
      menu: "Chicken Biryani, Salad, Yogurt",
      time: "9:00 - 10:30",
      cost: 120,
      specialDiet: false,
      notes: "",
    },
  ]);

  const totalCost = foodSchedule.reduce(
    (sum, meal) => sum + (meal.cost || 0),
    0
  );
  const averageCost = totalCost / (foodSchedule.length || 1);
  const specialDietMeals = foodSchedule.filter(
    (meal) => meal.specialDiet
  ).length;

  const handleUpdateSchedule = (mealId, mealData) => {
    if (mealId) {
      // Update existing meal
      setFoodSchedule(
        foodSchedule.map((meal) =>
          meal.id === mealId ? { ...meal, ...mealData } : meal
        )
      );
    } else {
      // Add new meal
      const newMeal = {
        ...mealData,
        id: foodSchedule.length + 1,
      };
      setFoodSchedule([...foodSchedule, newMeal]);
    }
  };

  const handleDeleteMeal = (mealId) => {
    setFoodSchedule(foodSchedule.filter((meal) => meal.id !== mealId));
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("common.food")}
            </h1>
            <p className="text-gray-600">{t("food.manageFoodSchedule")}</p>
          </div>

          <div className="flex gap-3">
            <div className="flex bg-gray-200 rounded-lg">
              <button
                onClick={() => setViewMode("schedule")}
                className={`px-4 py-2 rounded-lg ${
                  viewMode === "schedule"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-300"
                }`}
              >
                {t("food.schedule")}
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`px-4 py-2 rounded-lg ${
                  viewMode === "table"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-300"
                }`}
              >
                {t("common.table")}
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("food.totalMeals")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {foodSchedule.length}
                </p>
              </div>
              <FaUtensils className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("food.totalCost")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {totalCost.toLocaleString()} AFN
                </p>
              </div>
              <FaChartBar className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("food.averageCost")}
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">
                  {averageCost.toFixed(0)} AFN
                </p>
              </div>
              <FaChartBar className="w-8 h-8 text-yellow-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("food.specialDietMeals")}
                </p>
                <p className="text-2xl font-bold text-purple-600 mt-2">
                  {specialDietMeals}
                </p>
              </div>
              <FaCalendarAlt className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Content based on view mode */}
        {viewMode === "schedule" ? (
          <FoodSchedule
            schedule={foodSchedule}
            onUpdate={handleUpdateSchedule}
            onDelete={handleDeleteMeal}
            editable={true}
          />
        ) : (
          <FoodTable
            meals={foodSchedule}
            onEdit={(meal) => {
              handleUpdateSchedule(meal.id, meal);
            }}
            onDelete={handleDeleteMeal}
          />
        )}

        {/* Weekly Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t("food.weeklySummary")}
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-900">
                  {t("meals.breakfast")}
                </h3>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {
                    foodSchedule.filter((m) => m.mealType === "breakfast")
                      .length
                  }
                </p>
                <p className="text-sm text-blue-700">
                  {t("food.mealsScheduled")}
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-medium text-green-900">
                  {t("meals.lunch")}
                </h3>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {foodSchedule.filter((m) => m.mealType === "lunch").length}
                </p>
                <p className="text-sm text-green-700">
                  {t("food.mealsScheduled")}
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-medium text-purple-900">
                  {t("meals.dinner")}
                </h3>
                <p className="text-2xl font-bold text-purple-600 mt-2">
                  {foodSchedule.filter((m) => m.mealType === "dinner").length}
                </p>
                <p className="text-sm text-purple-700">
                  {t("food.mealsScheduled")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ClerkFood;
