import React from 'react'
import Teamintro from './Teamintro'
import Aboutbanner from './aboutbanner'
import Aboutquestion from './Aboutquestion'
import Aboutvisit from './Aboutvisit'
import Slider from './Slider'
import Count from './Count'



export default function Index() {
  return (
   <>
<Aboutbanner/>
<Count/>
<Slider/>
<Aboutvisit/>
   <Teamintro/>
 <Aboutquestion/>
   </>
  )
}
