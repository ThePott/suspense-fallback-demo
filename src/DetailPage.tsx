import { useNavigate } from "react-router"

const DetailPage = () => {
  const navigate = useNavigate()

  return (
    <div>
      <p>Detail Page</p>
      <button onClick={()=> navigate("/")}>To Main</button>
    </div>
  )
}

export default DetailPage