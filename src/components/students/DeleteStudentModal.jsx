import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaExclamationTriangle } from 'react-icons/fa'
import Modal from '../common/Modal'
import Button from '../common/Button'
import { useNotificationStore } from '../../store/notificationStore'

const DeleteStudentModal = ({ isOpen, onClose, student, onConfirm }) => {
  const { t } = useTranslation()
  const { notifyStudentDeleted } = useNotificationStore()

  const handleConfirm = () => {
    if (student) {
      // Send notification before deletion
      notifyStudentDeleted(student)
      
      // Call the confirm function
      onConfirm(student.id)
      
      // Close the modal
      onClose()
    }
  }

  if (!student) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('students.deleteStudent')}
      size="small"
    >
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
          <FaExclamationTriangle className="h-6 w-6 text-red-600" />
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {t('students.confirmDelete')}
        </h3>
        
        <p className="text-sm text-gray-500 mb-6">
          {t('students.deleteWarning')} <strong>{student.fullName}</strong>? 
          {t('students.deleteNotificationWarning')}
        </p>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex">
            <div className="flex">
              <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                {t('students.adminNotificationWarning')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            {t('common.cancel')}
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
          >
            {t('common.delete')}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default DeleteStudentModal