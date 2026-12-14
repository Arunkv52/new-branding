import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../ui/accordion'

const Faqs = () => {
  // Data import
  const items = [
    {
      value: 'list1',
      trigger: 'What is brand consulting, and why is it important for business?',
      content:
        `Brand consulting involves analyzing, developing, and managing a brand to enhance its
                                reputation and market presence. It's crucial for businesses as a strong brand can
                                differentiate you from competitors, build trust, and attract customers.`
    },
    {
      value: 'list2',
      trigger: 'Why should I hire a brand consultant?',
      content:
        `As a Brand consulting company in Tamilnadu, Prism Adverto assist businesses in acquiring
                                insights, formulating strategies, and crafting enduring brands that yield impactful
                                outcomes. These brands are meticulously designed to withstand the trials of time and
                                make a lasting imprint on the minds of potential customers.`
    },
    {
      value: 'list3',
      trigger: 'How can brand consulting benefit my business, especially in a competitive market?',
      content:
        ` Brand consulting helps identify your unique value proposition, target audience, and
                                competitive advantages. It ensures consistent messaging, positioning, and visual
                                identity, making your brand more memorable and appealing to customers.`
    },
       {
      value: 'list4',
      trigger: 'How can brand consulting help in rebranding or brand revitalization?',
      content:
        `Brand consulting can guide you through a strategic reevaluation of your brand, helping
                                identify weaknesses, redefine your brand's essence, and create a plan for a successful
                                rebrand or revitalization to align with current market trends.`
    }
  ]
  return (
    <>
      <div className='faqs-main grid grid-cols-2 mt-15 md:px-20 px-5 py-20'>
        <div className='faqs-content max-w-2xs'>
          <h4 className='md:text-5xl'>Faqs</h4>
          <p className='py-5 text-white/70'>
            Since 2001, we've believed a website should do more than make a
            great impression. It should generate qualified leads and help win
            more business.
          </p>
        </div>
        <div className=' mt-4'>
          <Accordion
            multiple
            className='max-w-full'
            defaultValue={['list1']}
          >
            {items.map(item => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </>
  )
}

export default Faqs
