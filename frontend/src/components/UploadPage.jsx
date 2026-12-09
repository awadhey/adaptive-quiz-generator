import { useState } from 'react'
import UploadForm from './UploadForm'

function UploadPage({ onQuizReady }) {
  const [file, setFile] = useState(null)

  return (
    <div className="w-full max-w-5xl flex justify-center">
      <UploadForm
        file={file}
        onFileChange={setFile}
        onQuizReady={onQuizReady}
      />
    </div>
  )
}

export default UploadPage