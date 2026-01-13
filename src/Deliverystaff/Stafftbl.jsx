import React from 'react'
import { Link } from 'react-router-dom'

function Stafftbl() {
  return (
    <>
    <div className='container'>
      {/* Header with Title and Add Button */}
      <div className='d-flex justify-content-between mx-3'>
        <h4 className='mt-4 text-warning'>Table List</h4>
        <Link to={'/add'} className="btn btn-success my-3 mt-4">
          Add Staff +
        </Link>
      </div>

      {/* Table Section */}
      <div className='table-responsive'>
        <table className='table table-success my-2'>
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Place</th>
              <th>Phone</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Rahul</td>
              <td>Kannur</td>
              <td>9876543210</td>
              <td>
                <Link to="/edit/1">
                  <i className="fa-solid fa-pen-to-square text-warning"></i>
                </Link>
              </td>
              <td>
                <i className="fa-solid fa-trash text-danger"></i>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>Priya</td>
              <td>Calicut</td>
              <td>9876543211</td>
              <td>
                <Link to="/edit/2">
                  <i className="fa-solid fa-pen-to-square text-warning"></i>
                </Link>
              </td>
              <td>
                <i className="fa-solid fa-trash text-danger"></i>
              </td>
            </tr>
            <tr>
              <td>3</td>
              <td>Amit</td>
              <td>Wayanad</td>
              <td>9876543212</td>
              <td>
                <Link to="/edit/3">
                  <i className="fa-solid fa-pen-to-square text-warning"></i>
                </Link>
              </td>
              <td>
                <i className="fa-solid fa-trash text-danger"></i>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </>
  )
}

export default Stafftbl