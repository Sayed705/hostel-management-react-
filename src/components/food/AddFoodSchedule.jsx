import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../common/Input";
import Select from "../common/Select";
import { DAYS_OF_WEEK, MEAL_TYPES } from "../../utils/constants";

const AddFoodSchedule = ({ onSubmit, initialData, onCancel }) => {
  const { t } = useTranslation();

  // ✅ SAFETY FIX (no logic change)
  const safeInitialData = initialData || {};

  const [formData, setFormData] = useState({
    day: safeInitialData.day ?? DAYS_OF_WEEK?.[0]?.value,
    mealType: safeInitialData.mealType ?? MEAL_TYPES?.[0]?.value,
    menu: safeInitialData.menu ?? "",
    time: safeInitialData.time ?? "08:00",
    cost: safeInitialData.cost ?? "",
    specialDiet: safeInitialData.specialDiet ?? false,
    notes: safeInitialData.notes ?? "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.menu.trim()) {
      newErrors.menu = t("validation.required");
    }

    if (!formData.time) {
      newErrors.time = t("validation.required");
    }

    if (formData.cost && parseFloat(formData.cost) < 0) {
      newErrors.cost = t("validation.positiveNumber");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        ...formData,
        cost: formData.cost ? parseFloat(formData.cost) : null,
      });
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      day: DAYS_OF_WEEK?.[0]?.value,
      mealType: MEAL_TYPES?.[0]?.value,
      menu: "",
      time: "08:00",
      cost: "",
      specialDiet: false,
      notes: "",
    });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label={t("food.day")}
          value={formData.day}
          onChange={(e) => setFormData({ ...formData, day: e.target.value })}
          options={DAYS_OF_WEEK}
          required
        />

        <Select
          label={t("food.mealType")}
          value={formData.mealType}
          onChange={(e) =>
            setFormData({ ...formData, mealType: e.target.value })
          }
          options={MEAL_TYPES}
          required
        />

        <Input
          label={t("food.menu")}
          value={formData.menu}
          onChange={(e) => setFormData({ ...formData, menu: e.target.value })}
          error={errors.menu}
          required
          placeholder={t("food.menuDescription")}
        />

        <Input
          label={t("food.time")}
          type="time"
          value={formData.time}
          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          error={errors.time}
          required
        />

        <Input
          label={t("food.cost")}
          type="number"
          value={formData.cost}
          onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
          error={errors.cost}
          min="0"
          step="0.01"
          placeholder={t("food.costPerPerson")}
        />

        <div className="md:col-span-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.specialDiet}
              onChange={(e) =>
                setFormData({ ...formData, specialDiet: e.target.checked })
              }
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">
              {t("food.specialDietMeal")}
            </span>
          </label>
        </div>

        <div className="md:col-span-2">
          <Input
            label={t("common.notes")}
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            placeholder={t("food.additionalNotes")}
            multiline
            rows={3}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t">
        {onCancel && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            {t("common.cancel")}
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {safeInitialData.id ? t("common.update") : t("common.add")}{" "}
          {t("food.meal")}
        </button>
      </div>
    </form>
  );
};

export default AddFoodSchedule;
