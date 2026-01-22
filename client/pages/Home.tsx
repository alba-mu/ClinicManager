import xtecLogo from '../assets/xtec.svg'

export default function Home() {
  return (
    <div>
      <p className="">
        <a href="https://xtec.dev" target="_blank" rel="noreferrer">
          <img 
            src={xtecLogo} 
            width="10%" 
            height="10%" 
            className="text-center rounded h-12 object-contain" 
            alt="xtec.dev Logo" 
          />
        </a>
      </p>
      {/* La sección de Time ha sido eliminada */}
    </div>
  )
}