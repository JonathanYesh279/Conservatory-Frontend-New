export default function Teachers() {
  const teachers = [
    { id: 1, name: 'ד"ר מריה גונסלס', specialization: 'כינור, מוסיקה קאמרית', experience: '15 שנים' },
    { id: 2, name: 'פרופ׳ יוחנן סמית', specialization: 'פסנתר, תיאוריה מוסיקלית', experience: '20 שנים' },
    { id: 3, name: 'גב׳ אלנה פטרוב', specialization: 'צ׳לו, ניצוח תזמורת', experience: '12 שנים' },
    { id: 4, name: 'מר ג׳יימס וילסון', specialization: 'כלי נשיפה', experience: '8 שנים' },
  ]

  return (
    <div className="p-6" dir="rtl">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">מורים</h1>
          <p className="text-gray-600">ניהול סגל ומדריכים</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
          הוסף מורה
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <div key={teacher.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-semibold text-lg">
                  {teacher.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-900">{teacher.name}</h3>
                <p className="text-sm text-gray-500">{teacher.experience}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600">{teacher.specialization}</p>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 bg-primary-50 text-primary-600 px-3 py-2 rounded text-sm hover:bg-primary-100">
                צפה בלו״ז
              </button>
              <button className="flex-1 bg-secondary-50 text-secondary-600 px-3 py-2 rounded text-sm hover:bg-secondary-100">
                ערוך פרופיל
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}