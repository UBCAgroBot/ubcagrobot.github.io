export const subteams = {
  Electrical: {
    name: "Electrical",
    role: "Electrical Lead",
    lead: "Artur Kochetygov",
    linkedin: "https://www.linkedin.com/in/artur-koch/",
    members: "12 members",
    description:
      "Work with the hardware we have, test as we go, and build our own solutions when existing parts fall short. We spend our time on the bench pushing motors and circuits to see how they actually behave, then designing custom boards and code to fill in the missing pieces.",
    project:
      "Our team is split into three focus areas: Steering, Drive Integration, and Power & Safety.\nWe are building a stepper motor test stand and custom Hall effect sensor boards for closed loop steering.\nDeveloping a digital-to-analog interface and PID speed controller for our drive motors.\nWe are assembling our 48V safety architecture including pre-charge circuits, main contactors, battery telemetry PCBs, and wireless emergency stops, while testing for electromagnetic interference (EMI).",
    tools:
      "We use Altium Designer (PCB design), LTSpice (circuit simulation), C++ (STM32 embedded programming), and lab diagnostic tools like oscilloscopes, waveform analyzers, and multimeters.",
    collaboration:
      "We work closely with the Mechanical team to bench test motor torque curves under load, and physically integrate our motors and safety hardware onto the chassis. We also coordinate with the Navigation team to bridge their onboard computer with our microcontrollers, providing real time wheel RPM and steering angle feedback for autonomous driving.",
    hours: "8",
    learning:
      "Electrical is for anyone interested in hands on hardware, or power electronics. Members learn the full hardware lifecycle: simulating circuits in LTSpice, designing custom PCBs in Altium, writing embedded C++ for microcontrollers, and soldering, wiring, and debugging real systems on the bench.",
    keywords: "Hands-on, Technical, Collaborative",
    quote:
      "The best part about leading Electrical is seeing a design go from a schematic on a screen to a physical board that actually drives a heavy robot. Here you will get your hands dirty, debug real hardware, and learn how to build systems that actually work in the field.",
  },
  "System Architecture": {
    name: "System Architecture",
    role: "System Architecture Lead",
    lead: "Daniel Ma",
    linkedin: "",
    members: "5 members",
    description:
      "System Architecture Subteam focuses on making video/data pipelines so that computer vision models can be deployed onto live video feed from cameras. The team also handles post-processing actions, which include implementing visual live-feed displays and sending data to other systems on the robot.",
    project:
      "System Architecture is currently developing a new video pipeline to optimize performance. Specifically, we are integrating new cameras into the system, fine tuning the pipeline for maximum GPU usage, and ensuring model outputs (such as bounding boxes from object detection) get processed and distributed to peripherals.",
    tools: "Python, Docker, GStreamer, Deepstream, ROS",
    collaboration:
      "Applied AI - we are deploying the custom models that they train.\n\nNavigation - we work using the same computer hardware, and they require specific output data from the video pipelines.",
    hours: "4–6",
    learning:
      "Who this subteam is for:\n- Majoring in computer science, or any engineering program\n- Interested in high-level work, software development, data pipelining, computer vision, or computer hardware\n\nWhat you can expect to learn:\n- Fundamentals of how video pipelines work and how data gets processed\n- Underlying computer hardware, such as GPU processing and memory optimization\n- GStreamer pipelining making use of optimized Deepstream plugins\n- Technical skills involving computer vision and peripheral communication.",
    keywords: "Overarching, flexible, dynamic",
    quote:
      'I love leading this subteam because our work kind of bridges everything together to make the robot "see" and "do", making the team really dependent on collaboration and systems thinking.',
  },
  Navigation: {
    name: "Navigation",
    role: "Co-Captain / Navigation Co-lead",
    lead: "Eric Xu",
    linkedin: "",
    members: "6 members including leads",
    description:
      "The navigation team uses different sensors on the robot and runs the data through an algorithm to determine the path on which the robot should travel.",
    project:
      "We are working on using 3D LiDAR, IMU, and cameras to navigate through a corn field while minimizing crop damage. We translate our algorithm determined from these sensors into actions the different motors can follow. We are also creating a simulation with a realistic environment to create more robust algorithms.",
    tools: "Embedded Systems, Microcontrollers, Python, C++",
    collaboration:
      "Electrical, for powering our computer, sensors, and motors. Mechanical for the design of our sensor position and mounting. Applied AI for more robust navigational algorithms",
    hours: "7–10",
    learning:
      "Coding, Microcontrollers, sensors, integration, simulation\n\nInterested in low level programming interfacing with hardware and software, algorithm design for dynamically finding the best path for our robot.\n\nECE students and CS students",
    keywords: "Thoughtful, Rewarding, Holistic",
    quote:
      "Every step along the way is something new to learn and perfect, with a team that enjoys what we do and supports each other.",
  },
  Mechanical: {
    name: "Mechanical",
    role: "Mechanical Co-lead",
    lead: "Christian Vevico",
    linkedin: "",
    members: "9 members",
    description:
      "Our team designs and builds the physical part of Agrobot's farming robot. This includes the frame that holds everything, the steering system that turns the front wheels, and the drive system that powers the rear wheels.",
    project:
      "This year, our mechanical team is manufacturing the full mechanical design for REV-3. We’ve brainstormed and redesigned several parts of the robot, and we’re using a bandsaw, a mill, and a drill press to turn sheet metal into finished parts.",
    tools: "SolidWorks",
    collaboration: "Electrical because we do lots of work integration together",
    hours: "6–8",
    learning:
      "Our team is a good fit for students who enjoy designing things and also get hands on experience to manufacture them by hand. You'll learn how to design parts in SolidWorks and make them from using tools like bandsaw, mill, waterjet, and drill press.",
    keywords: "",
    quote:
      "My favorite part of being a lead is seeing what the team comes up with when we're trying to solve a problem because sometimes we came up with crazy ideas that actually works. If you don't have much experience yet but want to learn how to design a part and build it in the shop, this team is a good fit for you.",
  },
  Mechatronics: {
    name: "Mechatronics",
    role: "Mechatronics Co-Lead",
    lead: "Omar Yusuf",
    linkedin: "https://www.linkedin.com/in/omar-z-yusuf",
    members: "11 members",
    description:
      "We are responsible for the design and manufacturing of new modules for the Agrobot that can add to the variety of agricultural tasks it can perform. These modules can include systems that identify and eliminate weeds, take soil and crop samples, or even harvest fruits and vegetables.",
    project:
      "Currently we are working on two major projects: a herbicide sprayer system for weed elimination, and a robotic arm capable of picking fruit autonomously. Our herbicide system is in the final stages of manufacturing, and our team is working on a new, more efficient tank design for the next iteration of the Agrobot. The robotic arm project is in the early design stages as we have decided to make a smaller scale prototype first before designing the full sized model which will be mounted on top of the Agrobot.",
    tools:
      "Our team uses SOLIDWORKS for CAD design and MATLAB Simulink for simulations to test the performance of our designs. We also use KiCad for PCB design, oscilloscopes and multimeters for circuit testing, and C++ for embedded programming.",
    collaboration:
      "We often coordinate with the mechanical subteam as they are responsible for ensuring seamless integration of all systems on the Agrobot. Together, we plan how our modules will be mounted and whether certain components will have to be redesigned to fit within our overall tolerances.",
    hours: "6 to 8",
    learning:
      "Our multidisciplinary subteam is for people who are interested in the combination of mechanical, electrical, and software design to create systems with real-world applications. On our team, you can specialize in a specific area, or choose to work across disciplines to improve your skills in both. You will gain experience with both design and manufacturing of mechanical and electrical components. We use a variety of software on our team, such as SOLIDWORKS for CAD, MATLAB for simulations. In addition to software, you will have the opportunity to use 3D printing, and solder PCBs, and for mechanical engineering majors you can hone your skills on the lathes and mills in the machine shop. Our team is open to all engineering majors, all we ask is that you demonstrate interest in at least one of mechanical, electrical, or software design.",
    keywords: "Multidisciplinary, Electromechanical, Integrated",
    quote:
      "What I enjoy about this subteam is that every member has autonomy to work on the projects that interest them the most. We are given the choice for whether we want to work on either the mechanical, electrical, or programming aspects of each project, or even pitch our own ideas for projects that we think would be a neat addition to the Agrobot.",
  },
};

export type SubteamProfile = (typeof subteams)[keyof typeof subteams];
