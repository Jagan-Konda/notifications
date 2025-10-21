const Notification = props => {
  const {notificationContainer, text, imageLink} = props
  return (
    <div className={notificationContainer}>
      <img src={imageLink} className='image' />
      <p>{text}</p>
    </div>
  )
}

const element = (
  <div className='bg-container'>
    <h1 className='heading'>Notifications</h1>
    <Notification
      notificationContainer='card primary'
      text='Information Message'
      imageLink='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
    />
    <Notification
      notificationContainer='card success'
      text='Success Message'
      imageLink='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
    />
    <Notification
      notificationContainer='card warning'
      text='Warning Message'
      imageLink='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
    />
    <Notification
      notificationContainer='card danger'
      text='Error Message'
      imageLink='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
    />
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
