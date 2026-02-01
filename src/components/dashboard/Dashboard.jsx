import { useState } from 'react'
import './Dashboard.css'
import { RiGraduationCapFill } from 'react-icons/ri'
import { RxDashboard } from 'react-icons/rx'
import { FaBook, FaClipboardList } from 'react-icons/fa'
import { GiDiscussion } from 'react-icons/gi'
import { LuCalendarDays } from 'react-icons/lu'
import { CiSettings } from 'react-icons/ci'

const Dashboard = () => {

  const [collapse, setCollapse] = useState(false)


  return (
    <div className='container'>
      <div className={`sidebar ${collapse ? "collapse" : ""}`}>
        <div className="top">
          <button onClick={() => setCollapse(!collapse)}><RiGraduationCapFill/></button>
          <h1>EduWave</h1>
        </div>

        <div className="lists">
          <ul>
            <li>
              <RxDashboard className='icon'/>
              <a href="/">Dashboard</a>
            </li>
            <li>
              <FaBook className='icon'/>
              <a href="/">Course</a>
            </li>
            <li>
              <FaClipboardList className='icon'/>
              <a href="/">Task</a>
            </li>
            <li>
              <GiDiscussion className='icon'/>
              <a href="/">Discussion</a>
            </li>
            <li>
              <LuCalendarDays className='icon'/>
              <a href="/">Calendar</a>
            </li>
            <li>
              <CiSettings className='icon'/>
              <a href="/">Settings</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="middle"></div>
      <div className="calendar"></div>
    </div>
  )
}

export default Dashboard
