type ImageProps ={
  
    src:string
}

const Image = ({src}:ImageProps) => {
  return (
    <div >

        <img  src={src} />
    </div>
  )
}

export default Image