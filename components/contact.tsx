import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";



export default function Contact() {

  return (

    <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 p-4 sm:p-6 md:p-12 py-12 sm:py-16 md:py-24 lg:pl-32">

      <div className="text-white w-full lg:max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Contactez-Nous</h2>
        <form className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <Input className="bg-gray-800" placeholder="Nom" />
            <Input className="bg-gray-800" placeholder="Email" />
            <Input className="bg-gray-800" placeholder="Téléphone" />
          </div>

          <Textarea className="bg-gray-800" placeholder="Message" rows={6} />

          <Button className="bg-amber-200 w-full sm:w-auto">Envoyer</Button>
        </form>
      </div>


      <div className="text-white text-left lg:text-right space-y-3 sm:space-y-4 w-full lg:w-auto">
        <p className="text-xl sm:text-2xl font-bold">+7 (495) 123-45-67</p>
        <p className="text-xl sm:text-2xl font-bold">+7 (495) 987-76-54</p>
        <p className="text-gray-400 text-sm sm:text-base">info@test.fr</p>
        <p className="text-gray-400 text-sm sm:text-base">manager@test.com</p>
        <p className="text-gray-400 mt-4 sm:mt-6 text-sm sm:text-base">Immobilier • Luxe</p>
        <p className="text-gray-400 text-sm sm:text-base">5 Rue Envoidespasse 78300</p>
      </div>

    </div>
  )
}
