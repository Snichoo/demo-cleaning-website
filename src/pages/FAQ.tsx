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
            
            {/* General Home Cleaning Column */}
            <div>
              <div className="flex items-center mb-6">
                <Badge variant="outline" className="mr-3 text-lg px-4 py-2">General Home Cleaning</Badge>
              </div>
              
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="quote-general" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How can I get a quote?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">All you need to do is fill in the booking form and you'll get a quote instantly. Our system will use the number of bedrooms and bathrooms to estimate the size of your home and then calculate how much time is need to give you a thorough and high quality clean.</p>
                    <p>If you need anything else done in addition to general home cleaning, then just choose from our extras. All extra have flat rate prices and are shown on the booking page.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="included-general" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What's included in a general home cleaning service?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">When you book a cleaning service with TidyStar Cleaning, you will get a thorough clean of your whole home, including your kitchen, bathrooms, bedrooms, and living areas.</p>
                    <p className="mb-4">Our cleaners follow a checklist system to ensure that all the areas of your home are properly clean. To see the full checklist, just scroll down.</p>
                    <p className="mb-4">We also offer extras that you can add to your cleaning service, including:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-4">
                      <li>Deep/initial cleaning (extra time to scrub mould, soap scum build up, or a build up of dust or mineral deposits)</li>
                      <li>Oven cleaning (interior of oven plus the trays)</li>
                      <li>Fridge interior</li>
                      <li>Window cleaning</li>
                      <li>Balcony cleaning (can be applied to a deck or patio as well)</li>
                      <li>Changing bedsheets</li>
                      <li>Carpet steam cleaning</li>
                    </ul>
                    <p>If you have specific requirements that you are concerned about, please feel free to let the cleaners know and they will be happy to oblige.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="equipment" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Do I need to provide cleaning equipment/products?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, you don't. Our cleaners will provide all of the cleaning products and equipment necessary for your service.</p>
                    <p>However, if you would prefer for the cleaners to use your equipment or products, then they would be perfectly happy to do so.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="deep-clean-first" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How do I add deep cleaning to my first service only?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">If you book a regular weekly, fortnightly, or monthly clean and add the 'deep clean' extra, then that extra will only be applied to your first booking.</p>
                    <p>Subsequent recurring bookings will not include the deep clean extra and will only be booked as general cleans.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="book-cleaner" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How can I book a cleaner?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>Simply fill in the booking form so we can calculate how much time is needed. Then enter your card details and click book. We'll match you with an experienced, professional cleaner, and then send you an email to confirm your booking.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carpet-stains" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Does carpet steam cleaning remove stains?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, carpet steam cleaning machines are not really designed to remove stains.</p>
                    <p className="mb-4">While carpet steam cleaning can remove light, superficial stains that have recently been added to the carpet, it is not the purpose of carpet steam cleaning and we do not guarantee the removal of any stains.</p>
                    <p className="mb-4">The purpose of carpet steam cleaning is to improve the hygiene of the carpet. Carpet steam cleaning machines use steam to extract dust, pollen, dander, and other allergens.</p>
                    <p>The process of carpet steam cleaning will not leave your carpet wet. They should be completely dry within a short period of time.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carpet-area" className="bg-white rounded-lg border px-6">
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

                <AccordionItem value="cleaning-time" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How long will it take to clean my home?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">That depends on the size of your home! Our system will estimate the amount of time needed by using the number of bedrooms and bathrooms to estimate the size of your home. If you add any extras then that will also add time to your job.</p>
                    <p className="mb-4">The time estimate are not shown when you make a booking online. This estimate of the total number of work hours needed is used for administration purposes only and can be provided on request.</p>
                    <p className="mb-4">Please note, the duration is an estimate of the maximum amount of time allowed. Some cleaners are more skilled, experienced, and efficient, and will, consequently, be able to complete our checklists in less time than estimated. This does not entitle you to a refund as you are paying for a checklist to be completed.</p>
                    <p>The minimum callout fee covers up to 2 hours of labour. Under no circumstances will be charge less than the equivalent of 2 hours of labour.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="num-cleaners" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How many cleaners will come to my home?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>That depends on which of our cleaners are available in your area at the time and day you've requested the service to take place. For bigger jobs, it's usually two people, but for smaller jobs it may just be one person.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="same-cleaners" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Will it always be the same cleaners who come?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">Yes, that's the plan. There are occasionally circumstances where we may change your cleaning team – like if they move or their performance is not satisfactory. So long as you're happy with your cleaners, they will be yours for as long as possible.</p>
                    <p className="mb-4">We use a checklist system and a rating system to ensure that you always receive a high quality clean.</p>
                    <p className="mb-4">Cleaners have to follow a set checklist for general home cleaning services. After the cleaning service is complete, we'll send you an email so you can rate the quality of your service and provide feedback to the cleaners.</p>
                    <p>The cleaners will use your feedback to ensure that you always get the service you expect. If you're not completely satisfied after 3 cleans, we'll send you new cleaners or let you cancel for free.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="be-home" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    Do I have to be home when the cleaners come?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">No, you don't! Many of our clients choose to leave a key for the cleaner so they can take advantage of their free time.</p>
                    <p>Our cleaners are background checked, so you're in safe hands.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="payment" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    How do I pay for my cleaning service?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p>When you make a booking, you will be required to enter your card details, which are stored in a secure, encrypted format (even we can't see them!). Payments are only processed after your cleaning service has been completed.</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="satisfaction-guarantee" className="bg-white rounded-lg border px-6">
                  <AccordionTrigger className="text-lg font-semibold text-left">
                    What is the Satisfaction Guarantee?
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-gray-700 pt-4">
                    <p className="mb-4">We use a checklist system and a rating system to ensure that you always receive a high quality clean.</p>
                    <p className="mb-4">Cleaners have to follow a set checklist for general home cleaning services. After the cleaning service is complete, we'll send you an email so you can rate the quality of your service and provide feedback to the cleaners.</p>
                    <p>The cleaners will use your feedback to ensure that you always get the service you expect. If you're not completely satisfied after 3 cleans, we'll send you new cleaners or let you cancel for free.</p>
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
                    <p className="mb-4">All you need to do is fill in the booking form and you'll get a quote instantly. Our system will use the number of bedrooms and bathrooms to estimate the size of your home and then calculate how much time is need to give you a thorough and high quality clean.</p>
                    <p className="mb-4">If you need an end of lease clean, then make sure you select the end of lease/bond cleaning service type. Selecting this option will add more time to your job and tell the cleaners to do a few extra things that your agent or property manager will expect.</p>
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
                    <p>Simply fill in the booking form so we can calculate how much time is needed. Then enter your card details and click book. We'll match you with an experienced, professional cleaner, and then send you an email to confirm your booking.</p>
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
                    <p>When you make a booking, you will be required to enter your card details, which are stored in a secure, encrypted format (even we can't see them!). Payments are only processed after your end of lease cleaning service has been completed.</p>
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

          {/* Cleaning Checklist Table */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Cleaning Checklists</h2>
            
            <div className="overflow-hidden">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">ALL AREAS</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">GENERAL<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">DEEP<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden"/>LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Dusting</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Vacuum carpets</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Sweep & mop floors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean mirrors</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Empty rubbish bins</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Remove cobwebs</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down skirting boards</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Dust cornices</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down doors, frames & handles</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Clean window interiors</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean interiors/exteriors of glass doors (1 set)</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe switches & power points</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                  <tr className="border">
                    <td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean accessible light fitting</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td>
                    <td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Kitchen Table */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">KITCHEN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">GENERAL<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">DEEP<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden"/>LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Stack & run dishwasher</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe down exteriors of appliances</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean stovetop & oven exterior</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe cabinet exteriors</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean microwave</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Sanitise splashback & benchtop</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Polish sink and taps</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Oven interior (incl. trays)</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean rangehood</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe cabinet, shelf & drawer interiors</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                </tbody>
              </table>
            </div>

            {/* Bathrooms & Laundry Table */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">BATHROOMS &<br className="sm:hidden"/>LAUNDRY</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">GENERAL<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">DEEP<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden"/>LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Scrub & sanitise toilet</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Clean & sanitise bathtub & shower</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down cabinet exteriors</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Wipe down benchtops</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Polish sink & taps</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Scrub mineral deposits & mould</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Clean cabinet, shelf & drawer interiors</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Dust accessible extractor fan vents</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                </tbody>
              </table>
            </div>

            {/* Bedrooms & Living Areas Table */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">BEDROOMS &<br className="sm:hidden"/>LIVING AREAS</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">GENERAL<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">DEEP<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden"/>LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Tidy beds</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Dust & wipe down furniture</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Dust & wipe down electronics</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Tidy up shoes, clothes & toys</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Wipe down exteriors of wardrobe & cupboards</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Clean interior of wardrobe & cupboards</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-red-600 text-lg sm:text-xl font-bold">✗</td><td className="p-2 sm:p-4 border text-center text-green-600 text-lg sm:text-xl font-bold">✓</td></tr>
                </tbody>
              </table>
            </div>

            {/* Optional Extras Table */}
            <div className="overflow-hidden mt-12">
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead>
                  <tr>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-left font-semibold border text-xs sm:text-sm">OPTIONAL EXTRAS</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">GENERAL<br className="sm:hidden"/>CLEAN*</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">DEEP<br className="sm:hidden"/>CLEAN</th>
                    <th className="bg-teal-500 text-white p-2 sm:p-4 text-center font-semibold border text-xs sm:text-sm">END OF<br className="sm:hidden"/>LEASE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Carpet Steam Cleaning</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$69 per area</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$69 per area</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$69 per area</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Wall Washing</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$69/hr</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$69/hr</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Oven Cleaning</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Rangehood</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Window Interiors (1-3 bedroom home)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64<br/>(1 hour of labour)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64<br/>(1 hour of labour)</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included<br/>(1 hour of labour)</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Window Interiors (4 bedroom home)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$99<br/>(1.5 hours of labour)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$99<br/>(1.5 hours of labour)</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included<br/>(1.5 hours of labour)</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Window Interiors (5 bedroom home)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$129<br/>(2 hours of labour)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$129<br/>(2 hours of labour)</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included<br/>(2 hours of labour)</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Window Interiors (6 bedroom home)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$159<br/>(2.5 hours of labour)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$159<br/>(2.5 hours of labour)</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included<br/>(2.5 hours of labour)</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Sliding Glass Doors</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 per set</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 per set</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">1 set Included<br/>$34 per extra set</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Blind Cleaning</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$33 per set</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$33 per set</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$33 per set</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Fridge Interior (must be empty)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Dishwasher Interior</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Tumble Dryer</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Cupboard Interiors</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64/hr</td><td className="p-2 sm:p-4 border text-center font-semibold text-green-600 text-xs sm:text-sm">Included<br/>(1 hour of labour)</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Small Balcony / Deck / Patio</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 each</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 each</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 each</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Large Balcony / Deck / Patio</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64 each</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64 each</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$64 each</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">Garage Sweep & Tidy</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 per car spot</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$34 per car spot</td></tr>
                  <tr><td className="p-2 sm:p-4 border text-xs sm:text-base">Changing Bedsheets</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$17 per bed</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$17 per bed</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td></tr>
                  <tr><td className="p-2 sm:p-4 border bg-gray-50 text-xs sm:text-base">End of Lease Flea Treatment (pest control)</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">N/A</td><td className="p-2 sm:p-4 border text-center text-xs sm:text-sm">$199</td></tr>
                </tbody>
              </table>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 p-4 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-700">
                *Optional extra prices displayed for general cleans are for once-off services. Regular clients get a discount on each extra (20% off for weekly clients & 15% off for fortnightly clients) except for carpet steam cleaning.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FAQ;