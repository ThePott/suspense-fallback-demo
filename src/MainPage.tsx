import { useNavigate } from 'react-router'

const MainPage = () => {
  const navigate = useNavigate()
  return (
    <div>
      <p>MainPage</p>
      <button onClick={() => navigate("/detail")}>To Main</button>
    </div>
  )
}

export default MainPage