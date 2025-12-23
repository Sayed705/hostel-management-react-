import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaUtensils,
  FaCoffee,
  FaMoon,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";
import Modal from "../common/Modal";
import AddFoodSchedule from "./AddFoodSchedule";

const FoodSchedule = ({
  schedule = [],
  onUpdate,
  onDelete,
  editable = true,
}) => {
  const { t } = useTranslation();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState(null);

  const daysOfWeek = [
    t("Saturday"),
    t("Sunday"),
    t("Monday"),
    t("Tuesday"),
    t("Wednesday"),
    t("Thursday"),
    t("Friday"),
  ];

  const mealTypes = [
    {
      key: "breakfast",
      icon: FaCoffee,
      label: t("meals.breakfast"),
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      key: "lunch",
      icon: FaUtensils,
      label: t("meals.lunch"),
      color: "bg-green-100 text-green-800",
    },
    {
      key: "dinner",
      icon: FaMoon,
      label: t("meals.dinner"),
      color: "bg-blue-100 text-blue-800",
    },
  ];

  const getMealForDay = (dayIndex, mealType) => {
    return schedule.find(
      (item) => item.day === daysOfWeek[dayIndex] && item.mealType === mealType
    );
  };

  const handleAddOrUpdate = (mealData) => {
    if (editingMeal) {
      onUpdate && onUpdate(editingMeal.id, mealData);
      setEditingMeal(null);
    } else {
      onUpdate && onUpdate(null, mealData);
    }
    setIsAddModalOpen(false);
  };

  const handleEdit = (meal) => {
    setEditingMeal(meal);
    setIsAddModalOpen(true);
  };

  const handleDelete = (mealId) => {
    if (window.confirm(t("food.confirmDelete"))) {
      onDelete && onDelete(mealId);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="px-6 py-4 border-b flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {t("food.schedule")}
          </h2>
          <p className="text-gray-600 text-sm">{t("food.weeklySchedule")}</p>
        </div>

        {editable && (
          <button
            onClick={() => {
              setEditingMeal(null);
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaPlus className="w-4 h-4" />
            <span>{t("food.addMeal")}</span>
          </button>
        )}
      </div>

      {/* Schedule Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                {t("food.day")}
              </th>
              {mealTypes.map((meal) => (
                <th
                  key={meal.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                >
                  <div className="flex items-center gap-2">
                    <meal.icon className="w-4 h-4" />
                    <span>{meal.label}</span>
                  </div>
                </th>
              ))}
              {editable && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("common.actions")}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {daysOfWeek.map((day, dayIndex) => {
              const dayMeals = schedule.filter((item) => item.day === day);

              return (
                <tr key={dayIndex} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{day}</td>

                  {mealTypes.map((mealType) => {
                    const meal = getMealForDay(dayIndex, mealType.key);

                    return (
                      <td
                        key={`${dayIndex}-${mealType.key}`}
                        className="px-6 py-4"
                      >
                        {meal ? (
                          <div>
                            <div className="font-medium">{meal.menu}</div>
                            <div className="text-sm text-gray-500">
                              {meal.time}
                            </div>
                            {meal.specialDiet && (
                              <div className="text-xs text-green-600 mt-1">
                                {t("food.specialDiet")}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-gray-400 text-sm">
                            {t("food.notScheduled")}
                          </div>
                        )}
                      </td>
                    );
                  })}

                  {editable && (
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {dayMeals.length > 0 ? (
                          <>
                            <button
                              onClick={() => handleEdit(dayMeals[0])}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                              title={t("common.edit")}
                            >
                              <FaEdit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(dayMeals[0].id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                              title={t("common.delete")}
                            >
                              <FaTrash className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingMeal({ day, mealType: "breakfast" });
                              setIsAddModalOpen(true);
                            }}
                            className="text-sm text-blue-600 hover:text-blue-800"
                          >
                            {t("food.addMeal")}
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      {schedule.length > 0 && (
        <div className="px-6 py-4 border-t bg-gray-50">
          <h3 className="font-medium text-gray-900 mb-2">
            {t("food.weeklySummary")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mealTypes.map((mealType) => {
              const mealCount = schedule.filter(
                (item) => item.mealType === mealType.key
              ).length;

              return (
                <div key={mealType.key} className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${mealType.color}`}>
                    <mealType.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{mealType.label}</p>
                    <p className="text-xs text-gray-500">
                      {mealCount} {t("food.mealsScheduled")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingMeal(null);
        }}
        title={editingMeal ? t("food.editMeal") : t("food.addMeal")}
      >
        <AddFoodSchedule
          onSubmit={handleAddOrUpdate}
          initialData={editingMeal}
          onCancel={() => {
            setIsAddModalOpen(false);
            setEditingMeal(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default FoodSchedule;
