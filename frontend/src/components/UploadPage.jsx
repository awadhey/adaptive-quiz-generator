import { useState } from 'react'
import UploadForm from './UploadForm'
import SamplePanel from './SamplePanel'
import { AnimatePresence, motion } from 'motion/react'

function UploadPage({ onQuizReady }) {
  const [file, setFile] = useState(null)
  const [showSample, setShowSample] = useState(true)

  function handleUseSample(sampleFile) {
    setFile(sampleFile)
    setShowSample(false)
  }

  return (
    <div
      className={`relative w-full max-w-5xl grid gap-6 justify-items-center ${
        showSample ? 'md:grid-cols-2' : ''
      }`}
    >
      <UploadForm file={file} onFileChange={setFile} onQuizReady={onQuizReady} />
            <AnimatePresence mode="popLayout">
            {showSample && (
            <motion.div
            key="sample-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="w-full flex justify-center"
          >
            <SamplePanel onUseSample={handleUseSample} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default UploadPage