import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const FAQ = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 lg:pt-28">
      <div className="bg-white shadow-sm">
        <Header />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">FAQ & Checklists</h1>
          
          {/* Two Column Layout for FAQs */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            
            {/* Commercial & High Pressure Cleaning Column */}
            <div>
              <div className="flex items-center mb-6">
                <Badge variant="outline" className="mr-3 text-lg px-4 py-2">Commercial & High Pressure Cleaning</Badge>
              </div>
              
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="quote-commercial" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How can I get a quote?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>
                      Fill in the contact form on our homepage and select the service type (Commercial Cleaning or High Pressure Cleaning).
                      Include any details you can (site size, frequency, surfaces, access times) and we&apos;ll get back to you with pricing and next steps.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="commercial-included" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What&apos;s included in commercial cleaning?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">
                      Every site is different, so commercial cleaning is scoped to your premises and schedule.
                      Typical tasks can include bathrooms/kitchenette areas, floors, bins, touchpoints, and common areas.
                    </p>
                    <p>
                      Tell us what areas matter most and your preferred frequency, and we&apos;ll tailor a plan to suit.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="pressure-uses" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What can high pressure cleaning be used for?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>
                      High pressure cleaning is great for lifting grime from outdoor surfaces like driveways, paths, patios, and some exterior walls.
                      Tell us what surfaces you want cleaned and we&apos;ll advise the best approach.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="commercial-hours" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Can you clean after hours?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>
                      Yes — we can often arrange after-hours or low-disruption times depending on your location and requirements.
                      Include your preferred times in the contact form.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* End of Lease Cleaning Column */}
            <div>
              <div className="flex items-center mb-6">
                <Badge variant="outline" className="mr-3 text-lg px-4 py-2">End of Lease Cleaning</Badge>
              </div>
              
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="quote-bond" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How can I get a quote?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">
                      Fill in the contact form on our homepage and select End of Lease Cleaning. Include your home details and any extras you think you&apos;ll need.
                      We&apos;ll review your request and get back to you with pricing and next steps.
                    </p>
                    <p>The standard end of lease/bond clean service includes:</p>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>oven cleaning (including the trays),</li>
                      <li>some time for window cleaning (including 1 set of sliding doors; if you need more time, the cleaners will advise on the day),</li>
                      <li>cleaning inside of all cupboards and drawers,</li>
                      <li>cleaning light fittings, skirting boards, range hood, extractor fans, and so on</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="quote-accuracy" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Are online quotes fixed/accurate?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">Our online quotation system assumes that:</p>
                    <ul className="list-disc pl-6 space-y-1 mb-4">
                      <li>You've entered the information correctly and followed the instructions</li>
                      <li>You've not omitted any optional extras you may need</li>
                      <li>Your home is in good condition</li>
                      <li>Your property is comparable in size and layout to other properties with the same number of bedrooms and bathrooms</li>
                    </ul>
                    <p className="mb-4">In 95% of cases, the quotations provided by our software are correct. However, if you omit information, your home is in a poorer condition than average, or your property is larger than the average property with the same number of bedrooms and bathrooms, then your service may require additional time.</p>
                    <p>If that is the case, then our professional cleaners will notify you on the day of your service and ask for approval of additional time. If they do this, please be aware that their intention is to ensure that you get your bond back. Our cleaners don't work miracles and need sufficient time in order to complete the service properly.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-included" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What's included in an end of lease clean?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">Our cleaners follow a checklist that is approved by property managers and agents all over Sydney & Melbourne. To see the full checklist, simply scroll down to the checklist section on this page.</p>
                    <p className="mb-4">When you choose the end of lease/bond cleaning service, you get everything that is needed to ensure you get your bond back, including:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-4">
                      <li>Thorough cleaning of all rooms (bathrooms, kitchen, bedrooms, and living areas);</li>
                      <li>Oven cleaning (including the trays);</li>
                      <li>Some time for window cleaning (including window tracks and outsides of 1 set of sliding doors; if you have a large home and need more time for the windows or glass doors, then the cleaners will advise you on the day of your service);</li>
                      <li>Cleaning inside of cupboards and drawers (1 hour of labour included);</li>
                      <li>Cleaning of light fittings, skirting boards, range hood, extractor fans; the things your agent will typically be looking for during their inspection.</li>
                    </ul>
                    <p>You also have the option to customise your service by adding optional extras, including but not limited to cleaning of walls, blinds, outdoor areas, white goods, and carpet steam cleaning.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carpet-included" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Is carpet steam cleaning included?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, carpet steam cleaning is not included as part of the standard bond cleaning service because not everyone needs it. If your rental property has carpet, then you may need steam cleaning if:</p>
                    <ol className="list-decimal pl-6 space-y-1 mb-4">
                      <li>You have pets and/or young children</li>
                      <li>You've lived in a the property for a few years</li>
                      <li>Your agent has told you that you need it done</li>
                    </ol>
                    <p>If you need it done, then you can add the carpet steam cleaning extra to your booking. Then select the number of rooms that need steam cleaning – make sure you count any staircases or hallways as a room or they won't be included in your booking.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carpet-stains-bond" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Does carpet steam cleaning remove stains?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, the residential carpet steam cleaning machines we use are not really designed to remove stains.</p>
                    <p className="mb-4">While residential carpet steam cleaning can remove light, superficial stains that have recently been added to the carpet, it is not the purpose of residential carpet steam cleaning and we do not guarantee the removal of any stains.</p>
                    <p className="mb-4">We also do not guarantee the removal of odours or pet hair embedded in carpet fibres. While we will attempt to do this, we cannot guarantee all odours or pet hair can be removed without causing damage to the carpet.</p>
                    <p className="mb-4">For carpets that are heavily soiled, stained, or have pet hairs embedded in them, we recommend that you contact a company that provides industrial carpet steam cleaning services. These companies may charge you for additional treatments that we do not offer.</p>
                    <p className="mb-4">The purpose of residential carpet steam cleaning is to improve the hygiene of the carpet. Residential carpet steam cleaning machines use steam to extract dust, pollen, dander, and other allergens.</p>
                    <p>The process of carpet steam cleaning should not leave your carpet wet. They should be able to completely dry within a short period of time.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carpet-area-bond" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What's considered an 'area' for carpet steam cleaning?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">An 'area' is any carpeted area up to 10 square meters in size. An area can be a bedroom, dining area, living area, hallway, staircase, foyer, landing, walk-in robe, and so on.</p>
                    <p className="mb-4">If an 'area' (e.g. bedroom, living/dinnig, etc.) is larger than 10 square meters, then please consider that section 2 'areas'. For example, if your living/dining area is a combined open space and is 12 square meters then please book 2 areas for this section.</p>
                    <p className="mb-4">As another example, if you have 1 bedroom that is 11 meters squared, 2 bedrooms smaller than 10 meters square, a hallway, and a combined living/dining area that is 13 meters square, you will need to book 7 areas:</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>large bedroom (2 areas)</li>
                      <li>2 regular bedrooms (2 areas)</li>
                      <li>hallway (1 area)</li>
                      <li>living/dining (2 areas)</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="flea-treatment" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What is end of lease flea treatment?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">If you've had pets in your rental property, then your agents will expect you to have a pest control service completed to ensure that there are no fleas in the property.</p>
                    <p>We offer a flea fumigation pest control treatment that you can add as an optional extra to your service. This will be completed by our service partner the day after your cleaning service. The pest control technician can provide you with a certificate to show your property manager.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="book-bond" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How can I book end of lease cleaning?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>
                      Submit the contact form on our homepage and we&apos;ll confirm the details and schedule your service.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-time" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How long does an end of lease clean take?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">Bond cleans take a minimum of 6 hours of labour, but the total time needed depends on the size of your home, what extras you add, and the relative condition of the property.</p>
                    <p className="mb-4">If two cleaners attend the job then it will take half the amount of time because they will split the labour hours.</p>
                    <p className="mb-4">Our system will calculate the amount of time needed by using the number of bedrooms and bathrooms to estimate the size of your home. If you add any extras (like blinds or balcony cleaning) then that will also add time to your job.</p>
                    <p>The time estimate are not shown when you make a booking online. This estimate of the total number of work hours needed is used for administration purposes and can be provided on request.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-num-cleaners" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How many cleaners will come to my home?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">That depends on which of our cleaners are available in your area at the time and day you've requested the service to take place. For bond cleaning it's usually a minimum of 2 cleaners, which means it will take half the the time quoted.</p>
                    <p>Why half the time? Because the hours worked it divided by the number of people who attend the job. e.g. if you need 6 hours of cleaning, then 2 cleaners will do 3 hours each, which comes to a total of 6 hours of work.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-be-home" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Do I have to be home when the cleaners come?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, you don't! Many of our clients choose to leave a key for the cleaner so they can take advantage of their free time.</p>
                    <p className="mb-4">Alternatively, if you live within 5 minutes of your agent, you could leave the keys with them for the cleaners to pick up and then drop off after the job is done.</p>
                    <p>Our cleaners are background checked, so you're in safe hands.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-payment" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How do I pay for my end of lease cleaning service?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>
                      Once we confirm your service details, we&apos;ll provide the available payment options and next steps.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bond-guarantee" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What is the 100% Bond Back Guarantee?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">If your agent or property manager is not satisfied with the end of lease clean, then we'll send the cleaners back to redo the job free of charge.</p>
                    <p className="mb-4">To be eligible for the bond back guarantee, you just need to tell us that there was a problem with the clean within 3 days of the job being completed.</p>
                    <p className="mb-4">As long as you let us know with 72 hour of the jobs completion, we'll send the cleaners back to redo it free of charge.</p>
                    <p className="mb-4">Only checklist items you have booked will be re-cleaned free of charge. If you have omitted optional extras in your original booking, then these can be done for an additional fee.</p>
                    <p>For more information, please read our terms and conditions.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Cleaning Checklist Table (End of Lease only) */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Cleaning Checklist</h2>

            {/* All Areas */}
            <div className="overflow-hidden">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">ALL AREAS</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden" />LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Dusting</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Vacuum carpets</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Sweep & mop floors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean mirrors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Empty rubbish bins</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Remove cobwebs</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down skirting boards</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Dust cornices</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down doors, frames & handles</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean window interiors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean interiors/exteriors of glass doors (1 set)</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe switches & power points</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean accessible light fitting</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Kitchen */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">KITCHEN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden" />LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down exteriors of appliances</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean stovetop & oven exterior</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe cabinet exteriors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean microwave</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Sanitise splashback & benchtop</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Polish sink and taps</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Oven interior (incl. trays)</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean rangehood</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe cabinet, shelf & drawer interiors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Bathrooms & Laundry */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">BATHROOMS &<br className="sm:hidden" />LAUNDRY</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden" />LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Scrub & sanitise toilet</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean & sanitise bathtub & shower</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down cabinet exteriors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe down benchtops</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Polish sink & taps</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Scrub mineral deposits & mould</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean cabinet, shelf & drawer interiors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Dust accessible extractor fan vents</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FAQ;