<script>
	import Card from '#lib/components/layout/Card.svelte';
</script>

<svelte:head>
	<title>About Me - Kehan</title>
</svelte:head>

<h1>About Me</h1>

<Card title="My Experience">
	<p>
		Hi, I'm Kehan. Originally from China, I hold a Bachelor's degree in Logistics Management and
		previously worked in supply chain operations before moving to the U.S. to pursue my Master's
		degree in Computer Science.
	</p>
	<p>
		I am currently based in Bellevue, WA, and actively seeking Software Development Engineer (SDE)
		internship opportunities for Summer 2027.
	</p>
	<p>My technical interests are broad, ranging from computer vision models to backend system design.</p>
	<p>I'm always eager to connect, collaborate, and exchange new ideas!</p>
</Card>

<Card title="My Education">
	<article class="school">
		<h3>Northeastern University, Seattle, U.S.</h3>
		<p>M.S. Computer Science</p>
		<p>Sep. 2025 - Mar. 2028 (Expected)</p>
	</article>
	<article class="school">
		<h3>Yunnan University, Kunming, China</h3>
		<p>B.A. Logistics Management</p>
		<p>Sep. 2020 - Jun. 2024</p>
	</article>
</Card>

<Card title="My Skill Sets">
	<article class="skills">
		<h3>Programming Languages</h3>
		<p>Python, Java, C, SQL, JS</p>

		<h3>Frameworks</h3>
		<p>
			OpenCV, PyTorch, FastAPI, React, Leaflet.js, Spring Boot, JUnit, SwiftUI, Core ML, Spark,
			Django
		</p>

		<h3>Develop Tools</h3>
		<p>
			JIRA, TestRail, AWS, Git, Docker, CI/CD Pipelines, Unit Testing, Integration Testing, Swift
			Package Manager, Kiro
		</p>
	</article>
</Card>

<style>
	.school {
		padding-left: var(--space-4);
		margin-bottom: var(--space-4);
	}

	.school h3 {
		margin: 0;
	}

	.skills h3 {
		margin-top: var(--space-2);
	}

	.skills p {
		margin-left: var(--space-5);
	}
</style>