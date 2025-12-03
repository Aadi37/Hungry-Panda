import { aboutUsContent } from "../Data/AboutData";
import aboutPageOne from "../Images/aboutPageOne.jpg";
import aboutcenter from "../Images/aboutcenter.jpg";
import aboutThree from "../Images/aboutThree.jpg"
const PageAbout = () => {
    return (
        <div className="container w-4/5 m-auto">
            <div className="row">

                <div className="MainWrap grid grid-cols-1 md:grid-cols-3 gap-10">

                    <div className="ColoumFirst">
                        {aboutUsContent.slice(0, 1).map((section, id) => (
                            <div key={id} className={`mb-4 coloum-${id}`}>
                                <h4 className="my-4">{section.heading}</h4>
                                {"content" in section && <p>{section.content}</p>}
                                <img src={aboutPageOne} alt="aboutPageOne" loading="lazy" className="my-10" />
                                {"list" in section && (
                                    <ul className="list-disc pl-4">
                                        {section.list.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* COLUMN 2 */}
                    <div className="ColoumTwo">
                        {aboutUsContent.slice(1, 2).map((section, id) => (
                            <div key={id} className="mb-4 relative">
                                <div className="SectionTwoHeading">
                                    <h4>{section.heading}</h4>
                                    {"content" in section && <p>{section.content}</p>}
                                </div>

                                <div className="ImageTwo my-4">
                                    <img src={aboutcenter} alt="imageTwo" loading="lazy" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* COLUMN 3 */}
                    <div className="ColoumThree">
                        <div className="Imagethree my-4">
                            <img src={aboutThree} alt="aboutThree" loading="lazy" />
                        </div>
                        {aboutUsContent.slice(4, 6).map((section, id) => (
                            <div key={id} className="my-10">
                                <h4 className={`mb-4 heading-${id}`}>{section.heading}</h4>
                                {"list" in section && (
                                    <ul className="list-disc pl-4">
                                        {section.list.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>


                </div>
            </div>
        </div>
    );
};

export default PageAbout;
