import React from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import FoodSchedule from '../../components/food/FoodSchedule'
import { FaUtensils, FaBell, FaExclamationCircle, FaCalendarAlt } from 'react-icons/fa'

const StudentFoodSchedule = () => {
  const { t } = useTranslation()

  // Mock food schedule data
  const foodSchedule = [
    {
      id: 1,
      day: 'Saturday',
      mealType: 'breakfast',
      menu: 'Eggs, Bread, Tea, Fruit',
      time: '07:00 - 08:30',
      cost: 100,
      specialDiet: false,
      notes: 'Fresh juice available'
    },
    {
      id: 2,
      day: 'Saturday',
      mealType: 'lunch',
      menu: 'Rice, Chicken Karahi, Salad, Raita',
      time: '13:00 - 14:30',
      cost: 150,
      specialDiet: false,
      notes: 'Vegetarian option available'
    },
    {
      id: 3,
      day: 'Saturday',
      mealType: 'dinner',
      menu: 'Chicken Biryani, Salad, Yogurt',
      time: '20:00 - 21:30',
      cost: 120,
      specialDiet: false,
      notes: ''
    },
    {
      id: 4,
      day: 'Sunday',
      mealType: 'breakfast',
      menu: 'Paratha, Omelette, Tea, Fruit',
      time: '07:30 - 09:00',
      cost: 80,
      specialDiet: false,
      notes: 'Special Sunday breakfast'
    },
    {
      id: 5,
      day: 'Sunday',
      mealType: 'lunch',
      menu: 'Qabli Pulao, Salad, Kabab',
      time: '13:30 - 15:00',
      cost: 180,
      specialDiet: true,
      notes: 'Traditional Afghan dish'
    },
    {
      id: 6,
      day: 'Sunday',
      mealType: 'dinner',
      menu: 'Chicken Handi, Naan, Salad',
      time: '20:30 - 22:00',
      cost: 130,
      specialDiet: false,
      notes: ''
    },
    {
      id: 7,
      day: 'Monday',
      mealType: 'breakfast',
      menu: 'Oatmeal, Toast, Tea, Banana',
      time: '07:00 - 08:30',
      cost: 70,
      specialDiet: true,
      notes: 'Healthy breakfast option'
    }
  ]

  const todaysMeals = foodSchedule.filter(meal => 
    meal.day === new Date().toLocaleDateString('en-US', { weekday: 'long' })
  )

  const specialAnnouncements = [
    {
      id: 1,
      title: t('food.eidSpecial'),
      description: t('food.eidSpecialDescription'),
      date: '2024-03-20',
      priority: 'high'
    },
    {
      id: 2,
      title: t('food.vegetarianWeek'),
      description: t('food.vegetarianWeekDescription'),
      date: '2024-03-25',
      priority: 'medium'
    }
  ]

  const dietaryPreferences = [
    { type: 'vegetarian', selected: true },
    { type: 'halal', selected: true },
    { type: 'no_pork', selected: true },
    { type: 'no_beef', selected: false },
    { type: 'gluten_free', selected: false }
  ]

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('common.food')}</h1>
            <p className="text-gray-600">{t('food.viewMealSchedule')}</p>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaBell className="w-4 h-4" />
            <span>{t('food.mealTimes')}: 7:00, 13:00, 20:00</span>
          </div>
        </div>

        {/* Today's Meals */}
        {todaysMeals.length > 0 && (
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">
                {t('food.todaysMeals')} ({new Date().toLocaleDateString('en-US', { weekday: 'long' })})
              </h2>
              <FaCalendarAlt className="w-6 h-6" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {todaysMeals.map((meal) => (
                <div key={meal.id} className="bg-white bg-opacity-20 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold">{t(`meals.${meal.mealType}`)}</h3>
                    <span className="text-sm bg-white bg-opacity-30 px-2 py-1 rounded">
                      {meal.time}
                    </span>
                  </div>
                  <p className="text-sm mb-2">{meal.menu}</p>
                  {meal.specialDiet && (
                    <span className="inline-block px-2 py-1 bg-green-500 text-white text-xs rounded">
                      {t('food.specialDiet')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weekly Schedule */}
        <FoodSchedule
          schedule={foodSchedule}
          editable={false}
        />

        {/* Special Announcements */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaBell className="w-5 h-5" />
            {t('food.specialAnnouncements')}
          </h2>
          <div className="space-y-4">
            {specialAnnouncements.map((announcement) => (
              <div 
                key={announcement.id} 
                className={`p-4 rounded-lg border ${
                  announcement.priority === 'high' 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-yellow-50 border-yellow-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{announcement.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{announcement.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">{announcement.date}</span>
                    {announcement.priority === 'high' && (
                      <FaExclamationCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dietary Preferences */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('food.dietaryPreferences')}
          </h2>
          <div className="space-y-4">
            <p className="text-gray-600">{t('food.preferencesDescription')}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {dietaryPreferences.map((preference) => (
                <div
                  key={preference.type}
                  className={`p-4 border rounded-lg text-center cursor-pointer transition-colors ${
                    preference.selected
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FaUtensils className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">
                    {t(`food.${preference.type}`)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="pt-4 border-t">
              <p className="text-sm text-gray-600">
                {t('food.preferencesNote')}
              </p>
            </div>
          </div>
        </div>

        {/* Meal Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('food.weeklyMeals')}</p>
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
                <p className="text-sm font-medium text-gray-600">{t('food.specialDietMeals')}</p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {foodSchedule.filter(m => m.specialDiet).length}
                </p>
              </div>
              <FaUtensils className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('food.averageCost')}</p>
                <p className="text-2xl font-bold text-purple-600 mt-2">
                  {Math.round(foodSchedule.reduce((sum, meal) => sum + meal.cost, 0) / foodSchedule.length)} AFN
                </p>
              </div>
              <FaUtensils className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

export default StudentFoodSchedule