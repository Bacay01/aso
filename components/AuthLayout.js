import Photo from "./Photo";
import Wordmark from "./Wordmark";
import { photos } from "@/lib/photos";

// Sign up / sign in. Phones and tablets: the form, centred. Laptops and up: a photo panel on
// the left that stays put while the form scrolls on the right.
export default function AuthLayout({ children, photo = photos.collage[0], line }) {
  return (
    <div className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-ink lg:sticky lg:top-0 lg:block lg:h-dvh">
        <Photo photo={photo} sizes="50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />
        <div className="absolute inset-x-0 top-0 p-12">
          <Wordmark className="text-4xl text-white" />
        </div>
        <p className="absolute inset-x-0 bottom-0 max-w-lg p-12 font-serif text-5xl italic leading-tight text-white">{line}</p>
      </aside>
      <div className="flex min-h-dvh items-start justify-center px-6 pt-14 pb-10 sm:px-10 md:items-center md:py-16">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
