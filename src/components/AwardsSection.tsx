export default function AwardsSection() {
  return (
    <div className="awoard__section">
      <div className="container">
        <div className="award__wraper table-responsive" data-aos="fade-up" data-aos-duration="2000">
          <table className="table w-100">
            <tbody>
              <tr>
                <td>
                  <span className="table__title">Our Awards</span>
                </td>
                <td className="cusnoe"></td>
                <td className="text-end">
                  <a href="#0" className="d-flex table__view justify-content-end align-items-center base gap-2">
                    <span>View My Work</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </td>
              </tr>
              <tr>
                <td>Site Of The Day</td>
                <td>Css & Animation</td>
                <td className="text-end">2018</td>
              </tr>
              <tr>
                <td>Best Business Model</td>
                <td>New Strategy</td>
                <td className="text-end">2019</td>
              </tr>
              <tr>
                <td>Motion Graphic</td>
                <td>3D & Visual Effect</td>
                <td className="text-end">2020</td>
              </tr>
              <tr>
                <td>Video Design</td>
                <td>Css & Animation</td>
                <td className="text-end">2022</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


