import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import UpdateNoteModal from '@/components/UpdateNoteModal'
import EnableNotificationsPrompt from '@/components/EnableNotificationsPrompt'
import MobileTutorial from '@/components/MobileTutorial'
import CompleteProfileModal from '@/components/CompleteProfileModal'
import LangSync from '@/i18n/LangSync'
import Seo from '@/components/Seo'

export default function Layout() {
  return (
    <>
      <Seo />
      <LangSync />
      {/* Les billets imprimés (mode camp) n'ont ni en-tête ni pied de page. */}
      <div className="print:hidden">
        <Header />
      </div>
      <main className="">
        <Outlet />
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
      <UpdateNoteModal />
      <EnableNotificationsPrompt />
      <MobileTutorial />
      <CompleteProfileModal />
    </>
  )
}
