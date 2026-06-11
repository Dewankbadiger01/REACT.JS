
import React, { useState } from 'react';

const App = () => {
  const [Title, setTitle] = useState("");
  const [detail, setdetail] = useState("");
  const [Task, setTask] = useState([]);
  const Submithandler = (e) => {
  e.preventDefault();
  const copyTask=[...Task]
  copyTask.push({Title,detail})
  setTask(copyTask)
  console.log(copyTask);
  console.log(Task);
  
  
    setTitle("")
    setdetail("")
    
  };
  const deleteNode=(idex)=>{

const copyTask=[...Task]
copyTask.splice(idex,1)
setTask(copyTask)
  }

  return (
    <div className='min-h-screen bg-black text-white p-10'>
      <div className='flex flex-col lg:flex-row gap-10'>

        {/* Form Section */}
        <form
          onSubmit={Submithandler}
          className='lg:w-1/2 flex flex-col gap-4'
        >
          <input
            type="text"
            placeholder='Enter Notes Heading'
            className='px-5 py-2 w-full font-medium border-2 rounded-lg bg-transparent outline-none'
         value={Title} onChange={(e)=>{
          setTitle(e.target.value)
         }}
         />

          <textarea
            className='px-5 py-2 w-full h-32 border-2 rounded-lg bg-transparent outline-none resize-none'
            placeholder='Write Details'
            value={detail} onChange={(e)=>{
              setdetail(e.target.value)
            }}
          />

          <button
            type='submit'
            className='bg-white active:scale-95 text-black px-5 py-2 rounded-lg w-fit'
          >
            Add Notes
          </button>
        </form>

        {/* Notes Section */}
        <div className='lg:w-1/2 border-l-2 pl-10'>
          <h1 className='text-3xl font-bold'>RECENT NOTES</h1>
          <div className='flex flex-wrap gap-5 mt-6 overflow-auto'>
            {Task.map(function(elem,idex){
              return <div key={idex} className='h-52 w-40 rounded-2xl py-9 px-4 bg-cover text-black bg-[url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAL0AAAELCAMAAAC77XfeAAAAdVBMVEX///////7///3///z///rm3fb9+/zt5/f28vnj2/Dj2vHh2PPy7/fy6/r59fzj3PTq4/bm3Pnz7fj59fjOufXLtPjXyPbLs/rTv/bd0fTo3/bNt/j9+//MtfrKsvzd0Pfd1PLVxvHRwfHVwvjq5vLl3+/e2OxINl9ZAAAL0ElEQVR4nO1diZqbKhSWg0sSsxgNY6KTbZr2/R/xHjZFIybT27r04+9UBA74i6yHJZ7n4ODg4ODg4ODg4PBvAiglHhG3PhDKbwmaEGZZCJQQtIMHfgVAEZ/UdgoiLAWKAdACA3Kn3q28e760bI/HlJsEYHlkiK8dvpHnFQcTJwqfX4Y9xdDEj77KPGeHU0aGZA8fjCVEPjLL84QnHVkfcnZB9pfzcUE973bJEWjnxuUHkIyd8UYhAgx+VwKXQzEceeLRjzMrPxV7lif8y4eHMr9H2Ta6X9ghRLIxx5Ed4n0c7yOK7MtTohH64J8YuyfZNo3ZuUwHyzuCfZl/eDV7fJFrnseUYHkgq5xdfUL5y/n3/OBTXgg8ZJ8XpIqC29kHEA//0pJ9Dcq+PJeXBAtAlfahYCDZ/WBlKAs1ueN3kEE424Bg6eDAIg4bdokIf0mg+LnCobK+YP/ji5WUZ33B3icRZn/tv89Zqm4/yoOi1Uh7jk2eRyrFw3TgnHMMMe9QzZ6SgOVrLZDmLPA72ZvRYCn+kn78C9Ah2bOjv2eXRLMHgkVwW/PK9+SZfZkXvsg3FP+whHxgZVlg+SY6xw3IHvwjK4lvYR93sT9/nBQS4JTvl/LCvopsuISv2Ht0kR8+wGD/+ZL9WbQBWOvfebH1IMXW6pyzH8mAja1ijw3SmW2oZn820/7cxZ6d76erhG7qIEvuB3yd42LQUivY+8fzIexk35nvUZCCrjGr2PywOLL8MGiNKdiTxaW8hucz1jl0z/KFFlgztu+uc0Czx2TnfQUimit64k3BwOypB7fLIRE1JiRYeyt/vGcR7WRvUCTb9ZaqL4S173Ug8nXaU4/XOwfR6CK3q+aGvaDM62RvxOIfL186vpCdTwORr9ljMqesLM+in/N1ZpGPPXvwo/L85QN5Yo/1Pe/6c6AvueYM639uo0HebIYHYu/RK1PsU8bKWwaQnQ55uVGd/1bax9uFxBqbK6xBD7ctvkd2K2VvaBgAfOQ/JCUgB9VDhiC/nEsOTFPdepIPdgDNvszLM5PIV/jiEUqWh0OJ/f5yDYM1tz7cdZ7FzlZ5iQRXmt4ZDjby8iOlukKk18tB1Y50y2pcYu6In4ldLthfuH2SIUdXJKwad/gMwcdn+7z0baIoDX1iyIX1m4QGhAyGW6RRiiMxOlzSC1r1nU42kDfEcPLETdUyAdT1vej9e0qQeEP20xwcHBwcHBwGAV0P16/986DR9rXQZAGPGbMn3qzTfp7sIVtKnOLlRLFbftrYUyLqmnC6+b53uCPVGh5F9mSaeOcFZ5nvFRz78eDYjwCip105e5gkeiodgHWartfpehmtJVJuR4eU/6V9pkKvd8t9rTyeTfFQdUlrDkLEmvQQbgTSuNhMFq867zPN9wqO/Xhw7MfDvNmDYz88YLsSiK+31UQRL62tFV8byodWJMomOrbik9g29nr+eMo55+XYcNLsX8KxHw+O/Qjgy7H4wix4bEXdBFBXVdCqulr2nkruhWjbX9lB3UF1FSaxVzok2+05itNt/wrBS4nfRl/Ugb21IiQMCf6DaIG3Ki3CUCYIN/kqEDPtpZOSaYaonEWaSS/tFCoHIUMpNYLJR0n/UAnWphB6kYFmmu8VHPvx4NiPh5mz5/37GSJUysI4Wivd43o8CK1lS02K9/ax1aeU2OwjaW7SCUGxsesx1fJhzDm61/FXPvFbsHSLXgYBbwLj2u6uHR96v3rredc5jv1ocOxHAMiZQuI/svZUXT2CazrVZtu9MaIjDc9GELOeeWPOkFo3cEG2iwPE7nQLmuBjskCO2JpOtdl2F7dNU9zG7SDGsO819jvbCpd6cf2AOedFe/j95nKm+V7BsR8Pjv14ILqHPCYFUl1bHj2B1HWWI0OS/VrtVmLWLeAHVqxWO2H+PwS/FwcSEReJnbrEK+t6TIBQJL//2IovFHIr0RvFSL1rzAuFRfzpT6yEvFCoGon2EzvHGqZyF3L4BKUaRQflF1arLkVkhuZSHJBh3+pN+A5rytdGvdHlGAEUXhfGQXsK34WbM5wwHPsRwOstMcThNeYk0TfrpjSBm3SVdCjiLE4vtIXvBLNFsenyt+sxQ6UArVaTThBuPeZ04diPh/myl5XqBPT33XhNnoi0H5dlD16RpxAt3l7AMjA8e3UP2ZKrCoPgFL+hUmzqF8WfqZz8Zuj2XePGiKxnhQvlB4aBmHUDoeyVf3qtj7I3lcK1qhhIy6GlZK6WC5mqZSNsI5QRbTPq3p0nCB/Zf3/MBrRhp11CXY4qdEukMlv+vftm5CeYbY3J4diPB8d+DBAs677P6xzfx5Lu98Hmj/WD8q/OTaZUOmqzN9am2fLsrTF5a7Xb7YJrvONGEAvTgoAL1NZYWwKLtDSefOMg7pBrxKKfg26BfV+50BFiT8FLtt9fw9p2N/z5RwXD7I21abY88XO7+n66cOzHw3zZEzHDMc+xFT+9H9sr8sjoVNFTY4YPvvc53dySzebxeN4VbTqh/+PJ0fDVng8tXZsdUT85PeqwTbmXeszFarMYQUP5xjMX9l3x/BAXAT+arAa8f2glZSbLvneuXL3BbGtMDsd+PPyr7Enn7Z9+fCPq958D8lRgCJNFOFlYV1kQoccMiuC6L+RNUYgbbgqLhLIbqCyF6VPdGbEVpqCKSjskOuqi6IqO25OfPTv1RH3f3D1gmI01S9Yquc+rKWfEZz7EjKEd2esM9K+W2jnAsR8Pc2WvfhZhruzFyJB6UQYjDwAt6Js7IdlKLoW83v7/Msy/hJ71mASojwNfeITPr+2Li9+dJsrd4qu8bb5vRa0s4PesxxTzWr8z6zYUfLfXbcJw7MfDXNnLn4+Rp6B45t4DrIwMMbHCwBM/ZVX5i7WSrdtKHsSkT+Wv4zPDQ4e8FtWbbb3eE4VpGEncgiRBQ1wkjFtuSez+2rMhL921f+1ki7/xkIYtso+tQvVTScuN/MWkxR/CGxGtLfeV21q52hfoqN0NJNqqEVvLp7KQZ//GoK4j2vZgsDf+xkO+MSz05ltqJRz78TBP9rpYTJh973pG7IBSuZpUDGQIeXeIhaI2d9Lyatvb8qDOkQJTXlOBdkNoADylK5yyHtOe+FyPWRTLQq7HbCsre2CTLNqKSLtoJf+kDDWVnUv7ChdC5eci3x+VW+UB2l69UQvppyCmf1/WF6MvmO7I0M26TRmO/XiYK3uQMz9ekpEnqIkhYyZIreYh2l3sX9b/db+8spoydViPtIN49pkjKWtln/0SqsL4Gu8qxeFuJy47Q5dYW/idFIjVRTns+HWnwpp6yFp4p6OQQXQg7W/Br57ND0+zbhNDXz9HYa75XsKxHw+O/SgQBZuSamXXiH1JgwBprAm3clc7g7wp95Dt7LUeM24pIieE3vWYQlW4LdL/rbr8a7DnerWzbMKzbv0LMmVzHG0nu8fzJWZbYwo49uPBsR8DRKkKW3pMQrRJ9O2zP9HXWqjT1L6kOvk/rKsUw78bzcnFJrKfy+Uy+RmcVj8Tfmf/JdYk0Ze/g+TJwh+WJIV9PaYaMk/iPGQbXi7tnWu+l3Dsx4NjPwamvy6tp4cMcsrFp11rAqcB374mELKl0mNOdj3mKrbvK5dZh054VN43tpKHbM+01OoVNBNm7+YMpwzHfgzIIsH792N34ztLZ7drhfAhlz3elslEET3srVWYCWyX6XZ0ZM8QzvbkJ7qtnUC+72hm3wo311Ir4diPh/my5zUtTPcUFLVDoBuyaFOSTPQEec7NTl7VmJSf4WINXx86SFv2d8SFWcfeDkrNcw5pU5YDh6zWbJP9kkd8XftOGhsVgfV3fjw9MuTn51RHt9kgT19r2ak+le3ZXyZo4+i2b0EH7WtrxXWIOuevnccw3xqTw7EfD479GFDVksfPx5wq+tZj8h/XWWFrtYpXNfgv/siLsD07tdwNe0cUbbmneJ6ijo0gv+ytldzi4WNPAYzNIardVmv6awuAucy/IURb2wagEaozaDuezqjdesxJY97sPbKeNfuxCTg4ODg4ODg4/AH8BwV1ea7oqDj2AAAAAElFTkSuQmCC)]'>
               <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.Title}</h3>
                <p className='mt-5 leading-tight font-medium'>{elem.detail}</p>
              </div>
              <button  onClick={(idex)=>{
deleteNode(idex)
              }} className='w-full cursor-pointer active:scale-95 bg-red-400 py-1 text-xs rounded font-bold text-white'>Delete</button>
              </div>
              })}
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;