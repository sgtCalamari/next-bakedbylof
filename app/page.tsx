export default function Home() {
  return (
    <main>
      <div className='hero min-h-screen' style={{backgroundImage: 'url(/photos/pexels-klaus-nielsen-6287295.jpg)'}}>
        <div className='hero-overlay bg-opacity-60'></div>
        <div className='hero-content text-center text-neutral-content'>
          <div className='max-w-md'>
            <h1 className='mb-5 text-5xl font-bold'>Welcome to L&ouml;f!</h1>
            <p className='mb-5'>L&ouml;f is a home bakery based in Western Massachusetts bringing local sourdough breads, bagels and cookies with love to our community.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
