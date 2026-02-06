import { GithubIcon, LinkedinIcon, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export function TeamSection() {
  const teamMembers = [
    {
      name: "Md Amaan",
      role: "Lead",
      image: "/images/team-photos/amaan_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Md+Waseel&background=8B5CF6&color=fff&size=200",
      bio: "Drives the teams vision, strategy, and execution to ensure overall success.",
      socials: {
        linkedin: "https://www.linkedin.com/in/mohammed-amaan01",
        github: "https://github.com/MohammedAmaan01",
        instagram: "https://www.instagram.com/mohammedamaan4369?utm_source=qr&igsh=eTZpeGR3MDJjZG9p"
      },
      delay: 0,
    },
    {
      name: "Ananya Dixit",
      role: "Co-Lead",
      image: "/images/team-photos/ananya_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Mahesh+Kumar+Pandey&background=EC4899&color=fff&size=200",
      bio: "Supports in decision-making and ensures smooth team coordination.",
      socials: {
        linkedin: "https://www.linkedin.com/in/ananya-dixit-797141392?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        github: "#",
        instagram: "https://www.instagram.com/ananyadixit2x7?igsh=MWY0d2ZhOW1sNnF2Ng=="
      },
      delay: 0.1,
    },
    {
      name: "Manik Manohar",
      role: "Tech Lead",
      image: "/images/team-photos/Manik_pic.jpeg",
      fallbackImage: "",
      bio: "Oversees technical development and ensures high-quality project delivery.",
      socials: {
        linkedin: "https://www.linkedin.com/in/manikmanohar/",
        github: "https://github.com/Manik-Manohar",
        instagram: "https://www.instagram.com/vibeswith.manik/"
      },
      delay: 0.2,
    },
    {
      name: "R.Charvitha",
      role: "Co-Tech Lead",
      image: "/images/team-photos/charvitha_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Amaan&background=10B981&color=fff&size=200",
      bio: "Assists in implementation and technical problem-solving.",
      socials: {
        linkedin: "https://www.linkedin.com/in/charvitha-reddy",
        github: "#",
        instagram: "https://www.instagram.com/charvitha_20?igsh=MXh4cDczeXhsaXUzcg=="
      },
      delay: 0.3,
    },
    {
      name: "R.Lahari",
      role: "HR",
      image: "/images/team-photos/lahari_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Harshith+Reddy&background=F59E0B&color=fff&size=200",
      bio: "Manages team relations and ensures a healthy work environment.",
      socials: {
        linkedin: "https://www.linkedin.com/in/lahari-rao-0419b9325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        github: "#",
        instagram: "https://www.instagram.com/_lahari__rao_?igsh=MWhzdWNhdm1zMjc3ZQ=="
      },
      delay: 0,
    },
    {
      name: "Saketh",
      role: "PR",
      image: "/images/team-photos/saketh_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Tej+Reddy&background=06B6D4&color=fff&size=200",
      bio: "Handles branding, promotions, and maintains strong external communication.",
      socials: {
        linkedin: "https://www.linkedin.com/in/saketh-emani-76aa5628b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        github: "#",
        instagram: "https://www.instagram.com/saketh_emani?igsh=MWkwcXVwZ2hoNXh1MA%3D%3D&utm_source=qr"
      },
      delay: 0.1,
    },
    {
      name: "Karthik Chandra",
      role: "PR",
      image: "/images/team-photos/karthik_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Ganesh+Pandey&background=8B5CF6&color=fff&size=200",
      bio: "Handles branding, promotions, and maintains strong external communication.",
      socials: {
        linkedin: "https://www.linkedin.com/in/karthik-chandra-6266b9326?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        github: "#",
        instagram: "https://www.instagram.com/karthikchandrakovuri?igsh=MThnNmlmejkzbWYyMw=="
      },
      delay: 0.2,
    },
    {
      name: "M.Mohith",
      role: "Treasurer/Logistics",
      image: "/images/team-photos/mohith_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=K+Navya&background=EC4899&color=fff&size=200",
      bio: "Manages resources and operational planning efficiently.",
      socials: {
        linkedin: "https://www.linkedin.com/in/mohith-mathukumalli-0086b8326?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        github: "#",
        instagram: "https://www.instagram.com/m.mohith_07_?igsh=MWRxZGQ3M2V4OGNpNg=="
      },
      delay: 0.3,
    },
    {
      name: "Aruri Srivalli",
      role: "Treasurer/Logistics",
      image: "/images/team-photos/srivalli_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Riya&background=3B82F6&color=fff&size=200",
      bio: "Manages resources and operational planning efficiently.",
      socials: {
        linkedin: "https://www.linkedin.com/in/srivalli-aruri-43083b3a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        github: "#",
        instagram: "https://www.instagram.com/srivalliaruri?igsh=aDRxbTF6YXFoZmMw"
      },
      delay: 0.4,
    },
    {
      name: "Vishal Togasia",
      role: "Treasurer/Logistics",
      image: "/images/team-photos/vishal_pic.jpeg",
      fallbackImage: "https://ui-avatars.com/api/?name=Habeeb&background=10B981&color=fff&size=200",
      bio: "Manages resources and operational planning efficiently.",
      socials: {
        linkedin: "#",
        github: "#",
        instagram: "https://www.instagram.com/wishhhhhhh_10?igsh=MXd0N3U5aDFjNGlo"
      },
      delay: 0.5,
    },
    {
      name: "Riya Chaurasiya",
      role: "Executive Member",
      image: "https://media.licdn.com/dms/image/v2/D5603AQGKFswogtuLAQ/profile-displayphoto-shrink_800_800/B56ZR5LMUUGoAc-/0/1737199765717?e=1750896000&v=beta&t=3DkqlGew2IdUalzVdfAXelEitwpfpRSAiW7B1STTX5A",
      fallbackImage: "https://ui-avatars.com/api/?name=Riya&background=3B82F6&color=fff&size=200",
      bio: "Supports leadership by executing plans and maintaining team efficiency.",
      socials: {
        linkedin: "https://www.linkedin.com/in/riya-chaurasiya-85939b28a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        github: "#",
        instagram: "https://www.instagram.com/r1yy.4?igsh=OXk4bGN1cG0zOTlq&utm_source=qr"
      },
      delay: 0,
    },,
  
  ];

  return (
    <section id="team" className="py-24 md:py-36 relative overflow-hidden bg-gradient-to-b from-background to-hackathon-purple/5">
      <div className="absolute inset-0 bg-[url(/images/bg-pattern.svg)] bg-no-repeat bg-cover opacity-10"></div>
      
      <div className="container relative">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-3 md:px-4 py-1 rounded-full border border-hackathon-blue/30 bg-hackathon-blue/10 text-hackathon-blue text-xs md:text-sm font-medium mb-4 md:mb-6"
          >
            Meet Our Team
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 gradient-heading"
          >
            The Architects of Hack Your Path 7.0
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed px-4 md:px-0"
          >
            Our dedicated team works tirelessly to create an amazing hackathon experience for all participants.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 px-4 md:px-0">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: member.delay }}
              className="team-card"
            >
              <div className="avatar-glow mb-4">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover border-2 border-white/10"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = member.fallbackImage;
                  }}
                />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
              <div className="text-sm font-medium text-hackathon-purple mb-3">{member.role}</div>
              
              <p className="text-white/70 text-sm mb-4">{member.bio}</p>
              
              <div className="flex items-center justify-center gap-3 mt-auto">
                {member.socials.linkedin !== "#" && (
                  <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white/90 transition-colors">
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                )}
                {member.socials.instagram !== "#" && (
                  <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white/90 transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {member.socials.github !== "#" && (
                  <a href={member.socials.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white/90 transition-colors">
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
