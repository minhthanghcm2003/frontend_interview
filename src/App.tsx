import Header from './components/Header/Header'
import MainContent from './components/Main/MainContent'

export default function App() {
  return (
    <div className='flex flex-col gap-6 min-h-screen max-w-360 mx-auto w-full my-4 px-4 sm:px-6 lg:px-8'>
      <Header />
      <hr className='border-t-2 border-dotted border-gray-300' />
      <main>
        <MainContent />
      </main>
      {/* <Footer /> */}
    </div>
  )
}
