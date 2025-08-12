import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
	Github,
	Linkedin,
	Mail,
	Phone,
	MapPin,
	Calendar,
	Download,
	Code,
	Gamepad2,
	Bot,
	Building,
	GraduationCap,
	Briefcase,
	Star,
} from "lucide-react";
import Image from "next/image";

export default function Resume() {
	const skills = {
		frontend: [
			"Next.js",
			"React",
			"TypeScript",
			"JavaScript",
			"HTML5",
			"CSS3",
			"Tailwind CSS",
		],
		backend: [
			"Node.js",
			"Python",
			"FastAPI",
			"Express.js",
			"PostgreSQL",
			"MongoDB",
		],
		ai: [
			"OpenAI API",
			"Machine Learning",
			"NLP",
			"Automation",
			"TensorFlow",
			"CrewAI",
			"N8N",
		],
		gamedev: [
			"Unity",
			"Unreal Engine 5",
			"C#",
			"C++",
			"Blueprint",
			"Game Design",
			"2D/3D Graphics",
			"Physics",
		],
		tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "Photoshop", "Azure"],
	};

	const experiences = [
		{
			title: "Fundador/Desenvolvedor",
			company: "Ehad Group",
			period: "Jan 2025 - Presente",
			location: "Joinville, Santa Catarina, Brasil",
			description: [
				"Empresa especializada em desenvolvimento de jogos indie",
				"Gestão de equipe, projetos e desenvolvimento em C++/Verse",
			],
		},
		{
			title: "Desenvolvedor Fullstack",
			company: "Versionne",
			period: "Mai 2023 - Presente",
			location: "Joinville, Santa Catarina, Brasil",
			description: [
				"Desenvolvimento de aplicações web responsivas com React e Next.js",
				"Criação de APIs RESTful com Node.js e Python",
				"Implementação de sistemas de pagamento e e-commerce",
				"Automação de processos empresariais usando Python e IA",
			],
		},
		{
			title: "Produtor Técnico/TI",
			company: "Onda Dura",
			period: "Jan 2019 - Mai 2023",
			location: "Joinville, Santa Catarina, Brasil",
			description: [
				"Coordenação de projetos técnicos e equipes multidisciplinares",
				"Desenvolvimento de soluções criativas para produção audiovisual",
				"Gestão de workflows e otimização de processos produtivos",
				"Implementação de tecnologias inovadoras em projetos criativos",
			],
		},
		{
			title: "Assistente de Direção Criativa",
			company: "Hero Base",
			period: "Nov 2021 - Mar 2022",
			location: "Joinville, Santa Catarina, Brasil",
			description: [
				"Apoio na concepção e desenvolvimento de projetos criativos",
				"Colaboração em estratégias de comunicação visual e digital",
				"Participação em brainstorms e desenvolvimento de conceitos",
				"Suporte técnico em projetos de design e desenvolvimento",
			],
		},
	];

	const projects = [
		{
			name: "Automação de Workflows com N8N",
			tech: ["N8N", "Python", "Webhook", "API Integration"],
			description:
				"Sistema completo de automação empresarial integrando CRM, e-mail marketing e notificações usando N8N para orquestrar workflows complexos",
		},
		{
			name: "Sistema de Automação IA",
			tech: ["Python", "OpenAI API", "FastAPI"],
			description:
				"Plataforma de automação inteligente para otimização de workflows empresariais",
		},
		{
			name: "Sistema de Gestão Empresarial + API's",
			tech: ["React.js", "JavaScript", "Asaas"],
			description:
				"Sistemas ERP integrados com API's: Sicoob, Sicredi e Asaas",
		},
		{
			name: "Programação em Unreal Engine 5",
			tech: ["Unreal Engine 5", "C++", "Blueprint"],
			description:
				"Desenvolvimento de jogos e experiências interativas usando a mais recente engine da Epic Games",
		},
	];

	const languages = [
		{ name: "Português", level: "Nativo" },
		{ name: "Inglês", level: "Avançado" },
		{ name: "Espanhol", level: "Básico" },
	];

	return (
		<div className="min-h-screen bg-black text-white">
			{/* Header */}
			<header className="bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20"></div>
				<div className="relative container mx-auto px-6 py-12">
					<div className="flex flex-col lg:flex-row items-center gap-8">
						<div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-400 shadow-2xl">
							<Image
								src="/images/perfil.png"
								alt="Foto de perfil - Desenvolvedor FullStack"
								width={128}
								height={128}
								className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
							/>
						</div>
						<div className="flex-1 text-center lg:text-left">
							<h1 className="text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
								Desenvolvedor FullStack
							</h1>
							<p className="text-xl text-purple-200 mb-4">
								Especialista em Next.js, TypeScript, Python & AI
							</p>
							<div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-purple-100">
								<div className="flex items-center gap-2">
									<Mail className="w-4 h-4" />
									alex.oliveiraod@gmail.com
								</div>
								<div className="flex items-center gap-2">
									<Phone className="w-4 h-4" />
									+55 (47) 98424-7253
								</div>
								<div className="flex items-center gap-2">
									<MapPin className="w-4 h-4" />
									Brasil
								</div>
							</div>
						</div>
						<div className="flex gap-3"></div>
					</div>
				</div>
			</header>

			<div className="container mx-auto px-6 py-12 max-w-6xl">
				<div className="grid lg:grid-cols-3 gap-8">
					{/* Main Content */}
					<div className="lg:col-span-2 space-y-8">
						{/* Professional Summary */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-purple-300">
									<Star className="w-5 h-5" />
									Resumo Profissional
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-gray-300 leading-relaxed">
									Desenvolvedor FullStack com 3 anos de experiência sólida em
									tecnologias modernas como Next.js, TypeScript, JavaScript e
									Python. Fundador da Ehad Group, empresa especializada em
									desenvolvimento de jogos indie e soluções com inteligência
									artificial. Expertise em criar aplicações web escaláveis,
									sistemas de automação inteligente e experiências de jogos
									únicas. Apaixonado por transformar ideias complexas em
									soluções digitais eficientes e inovadoras.
								</p>
							</CardContent>
						</Card>

						{/* Experience */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-blue-300">
									<Briefcase className="w-5 h-5" />
									Experiência Profissional
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-6">
								{experiences.map((exp, index) => (
									<div key={index} className="relative">
										{index > 0 && <Separator className="mb-6 bg-gray-700" />}
										<div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
											<div>
												<h3 className="text-lg font-semibold text-white">
													{exp.title}
												</h3>
												<p className="text-purple-300 font-medium">
													{exp.company}
												</p>
											</div>
											<div className="text-sm text-gray-400 flex items-center gap-4">
												<span className="flex items-center gap-1">
													<Calendar className="w-4 h-4" />
													{exp.period}
												</span>
												<span className="flex items-center gap-1">
													<MapPin className="w-4 h-4" />
													{exp.location}
												</span>
											</div>
										</div>
										<ul className="space-y-2 text-gray-300">
											{exp.description.map((item, i) => (
												<li key={i} className="flex items-start gap-2">
													<span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
													{item}
												</li>
											))}
										</ul>
									</div>
								))}
							</CardContent>
						</Card>

						{/* Projects */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-purple-300">
									<Code className="w-5 h-5" />
									Projetos Destacados
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								{projects.map((project, index) => (
									<div
										key={index}
										className="p-4 bg-gray-800 rounded-lg border border-gray-700"
									>
										<h3 className="font-semibold text-white mb-2">
											{project.name}
										</h3>
										<p className="text-gray-300 text-sm mb-3">
											{project.description}
										</p>
										<div className="flex flex-wrap gap-2">
											{project.tech.map((tech) => (
												<Badge
													key={tech}
													variant="outline"
													className="border-blue-500 text-blue-300 text-xs"
												>
													{tech}
												</Badge>
											))}
										</div>
									</div>
								))}
							</CardContent>
						</Card>
					</div>

					{/* Sidebar */}
					<div className="space-y-6">
						{/* Contact */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="text-blue-300">Contato</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								<div className="flex items-center gap-3 text-gray-300">
									<Github className="w-4 h-4 text-purple-400" />
									<span className="text-sm">github.com/AlexOliveiraod</span>
								</div>
								<div className="flex items-center gap-3 text-gray-300">
									<Linkedin className="w-4 h-4 text-blue-400" />
									<span className="text-sm">
										linkedin.com/in/alex-oliveira-772909234
									</span>
								</div>
								<div className="flex items-center gap-3 text-gray-300">
									<Building className="w-4 h-4 text-purple-400" />
									<span className="text-sm">Ehad Group</span>
								</div>
							</CardContent>
						</Card>

						{/* Skills */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="text-purple-300">
									Habilidades Técnicas
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div>
									<h4 className="font-medium text-white mb-2 flex items-center gap-2">
										<Code className="w-4 h-4 text-blue-400" />
										Frontend
									</h4>
									<div className="flex flex-wrap gap-1">
										{skills.frontend.map((skill) => (
											<Badge
												key={skill}
												variant="secondary"
												className="bg-blue-900/50 text-blue-300 text-xs"
											>
												{skill}
											</Badge>
										))}
									</div>
								</div>
								<div>
									<h4 className="font-medium text-white mb-2 flex items-center gap-2">
										<Building className="w-4 h-4 text-purple-400" />
										Backend
									</h4>
									<div className="flex flex-wrap gap-1">
										{skills.backend.map((skill) => (
											<Badge
												key={skill}
												variant="secondary"
												className="bg-purple-900/50 text-purple-300 text-xs"
											>
												{skill}
											</Badge>
										))}
									</div>
								</div>
								<div>
									<h4 className="font-medium text-white mb-2 flex items-center gap-2">
										<Bot className="w-4 h-4 text-blue-400" />
										IA & Automação
									</h4>
									<div className="flex flex-wrap gap-1">
										{skills.ai.map((skill) => (
											<Badge
												key={skill}
												variant="secondary"
												className="bg-blue-900/50 text-blue-300 text-xs"
											>
												{skill}
											</Badge>
										))}
									</div>
								</div>
								<div>
									<h4 className="font-medium text-white mb-2 flex items-center gap-2">
										<Gamepad2 className="w-4 h-4 text-purple-400" />
										Game Dev
									</h4>
									<div className="flex flex-wrap gap-1">
										{skills.gamedev.map((skill) => (
											<Badge
												key={skill}
												variant="secondary"
												className="bg-purple-900/50 text-purple-300 text-xs"
											>
												{skill}
											</Badge>
										))}
									</div>
								</div>
							</CardContent>
						</Card>

						{/* Education */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-blue-300">
									<GraduationCap className="w-5 h-5" />
									Formação
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								<div>
									<h4 className="font-medium text-white">
										Tecnologia em Sistemas
									</h4>
									<p className="text-sm text-gray-400">
										Universidade Descomplica • 2024-Cursando
									</p>
								</div>
								<div>
									<h4 className="font-medium text-white">Certificações</h4>
									<p className="text-sm text-gray-400">
										AWS, Google Cloud, Unity
									</p>
								</div>
							</CardContent>
						</Card>

						{/* Languages */}
						<Card className="bg-gray-900 border-gray-800">
							<CardHeader>
								<CardTitle className="text-purple-300">Idiomas</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2">
								{languages.map((lang) => (
									<div
										key={lang.name}
										className="flex justify-between items-center"
									>
										<span className="text-white text-sm">{lang.name}</span>
										<Badge
											variant="outline"
											className="border-purple-500 text-purple-300 text-xs"
										>
											{lang.level}
										</Badge>
									</div>
								))}
							</CardContent>
						</Card>
					</div>
				</div>
			</div>

			{/* Footer */}
			<footer className="bg-gradient-to-r from-purple-900 to-blue-900 py-6 mt-12">
				<div className="container mx-auto px-6 text-center">
					<p className="text-purple-200 text-sm">
						© 2024 Desenvolvedor FullStack • Fundador da Ehad Group
					</p>
				</div>
			</footer>
		</div>
	);
}
