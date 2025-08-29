function Hero() {
    return (  
         <section className="container-fluid" id="supportHero">
      <div   id="supportWrapper">
        <h5>Support Portal</h5>
        <a href="" >Track Tickets</a>
      </div>
      <div className="row mg-pd">
        <div className="col-6 pd-0">
          <h4 >
            Search for an answer or browse help topics <br /> to create a ticket
          </h4>
          <input type="text" placeholder="Eg. how do I activate F&O" className="mb-2"/>
          <br />
          <a href="">Track account opening</a>
          <a href="" className="ms-3">Track segment activation</a>
          <a href="" className="ms-3">Intraday <br /> margins</a>
          <a href="" className="ms-3">Kite user manual</a>
        </div>
        <div className="col-6 ">
          <h4 >Featured</h4>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
    );
}

export default Hero;