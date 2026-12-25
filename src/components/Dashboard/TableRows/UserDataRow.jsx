import PropTypes from 'prop-types'
import { useState } from 'react'

import { useMutation } from '@tanstack/react-query'

import toast from 'react-hot-toast'
import useAuth from '../../../hooks/useAuth'
import useAxiosSecure from '../../../hooks/useAxiosSecure'
import UpdateUserModal from '../../Modal/UpdateUserModal'

const UserDataRow = ({ user, refetch }) => {
  const { user: loggedInUser } = useAuth()

  const [isOpen, setIsOpen] = useState(false)
  const axiosSecure = useAxiosSecure()
  const { mutateAsync } = useMutation({
    mutationFn: async role => {
      const { data } = await axiosSecure.patch(
        `/users/update/${user?.email}`,
        role
      )
      return data
    },
    onSuccess: () => {
      refetch()
      toast.success('User role updated successfully!')
      setIsOpen(false)
    },
  })

  //   modal handler
  const modalHandler = async selected => {
    if (loggedInUser.email === user.email) {
      toast.error('Action Not Allowed')
      return setIsOpen(false)
    }

    const userRole = {
      role: selected,
      status: 'Verified',
    }

    try {
      await mutateAsync(userRole)
    } catch (err) {
      toast.error(err.response?.data?.message || err.message)
    }
  }
  return (
    <tr>
      <td>
        <strong>{user?.displayName || user?.name || 'Survey Vista member'}</strong>
        <small>{user?.email}</small>
      </td>
      <td>
        <span className='status-pill status-pill--active'>{user?.role}</span>
      </td>
      <td>
        {user?.status || 'Verified'}
      </td>
      <td>
        <button
          onClick={() => setIsOpen(true)}
          className='button button--outline button--compact'
          disabled={loggedInUser.email === user.email}
        >
          Update role
        </button>
        {/* Update User Modal */}
        <UpdateUserModal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          modalHandler={modalHandler}
          user={user}
        />
      </td>
    </tr>
  )
}

UserDataRow.propTypes = {
  user: PropTypes.object,
  refetch: PropTypes.func,
}

export default UserDataRow