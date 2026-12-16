import cms from './cms-content.json';
import {ruArticles,ruProjects} from './ru-content';

export const media = {
  hero:'/assets/hero.mp4',
  services:'/assets/bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm',
  approach:'/assets/xe0nnuNjChbThpMstFBYHkvU.webm',
  cta:'/assets/mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm',
};
export const images = {
  cigna:'/assets/CBRoeAHq2NW2loipMylPIKisfg.avif',
  aetna:'/assets/cXpK91f98xzxXo2eBXO917R1c.avif',
  anthem:'/assets/gun6V1MLmMp8XY0hv2KMfs1th4A.avif',
  cvs:'/assets/FQXmVhMzqNUJFPsDuEOeUrQLJDw.png',
  united:'/assets/2J86IufU7HsGsWmOgdkU7asaFA.png',
  article:'/assets/UCTe6NAy5D1bU0Z5M5DI4ZatcSU.avif',
  abstract:'/assets/oKGoYV4RcSem7ivNpUPTbnwTcQ.avif',
  building:'/assets/IWELMcpDFHIDozbZTATpQu2f8.avif'
};
export const projectDetails=cms.projects.map((project,index)=>({...project,...ruProjects[index],metrics:project.metrics.map((metric,metricIndex)=>({...metric,...ruProjects[index].metrics[metricIndex]})),facts:{...project.facts,...ruProjects[index].facts}}));
export const articleDetails=cms.articles.map((article,index)=>({...article,...ruArticles[index]}));
export const projects=projectDetails.map(project=>({slug:project.slug,name:project.name,text:project.description,image:project.preview,logo:project.logo}));
export const articles=articleDetails.map(article=>({slug:article.slug,name:article.title,read:article.duration,text:article.description,image:article.image}));
export const services=[
  ['Защита','Защищаем ИИ-системы и данные надёжными протоколами, соблюдая строгую конфиденциальность.'],
  ['Создание агентов','Разрабатываем ИИ-агентов под конкретные задачи, собственную логику и глубокую интеграцию с вашими инструментами.'],
  ['Облачное масштабирование','Оптимизируем инфраструктуру нагруженных ИИ-приложений, сохраняя скорость и готовность к любому спросу.'],
  ['Аналитика данных','Превращаем данные в выводы и строим конвейеры и векторные хранилища для роста бизнеса.']
];
export const features=[
  ['Исследование','Находим скрытые закономерности в неструктурированных данных и строим внутренние графы знаний.','Находим пробелы в документации и объединяем изолированные данные.','Карта знаний'],
  ['Анализ','Точно оцениваем качество агентов: точность, безопасность и релевантность контекста в реальном времени.','Измеряем каждое взаимодействие для полного контроля качества.','Метрики качества'],
  ['Обучение','Улучшаем модели с участием экспертов и настраиваем веса и логику под уникальный голос бренда.','Оптимизируем модель под задачи конкретной отрасли.','Настройка модели'],
  ['Запуск','Выводим агентов в продакшен одним действием с глобальной задержкой менее 50 мс.','Развёртывание в любом облаке или внутри компании.','Запустить']
];
export const integrations=[
  '/assets/7VcU1qOYwgKXsKvmvZGBuTaftg.png',
  '/assets/r9UAuHkgdRhjYN56cB9oRLEHWz8.png',
  '/assets/YlRlJnhqQraX7huzZhITzkH4U.png',
  '/assets/6EoqcAKfYnRVpVY7Le3pIKCy3Q.png',
  '/assets/WOhKACILgXsnGfhQKAGjo4TYIM.png',
  '/assets/RkMSApweL1xYKjC7arctmx5nYo.png',
  '/assets/KURqdjInfzhoRDp34xaacvGYdg.png',
  '/assets/FIXONOogIRheuO0xDAKZ06R8o.png',
  '/assets/VmEqP9bksrHeavdl3RX0Hu5ye8.png',
  '/assets/H26tCwLRPt99xYPOzhRktmzdWo.png',
  '/assets/fAczYhal0HdKW16WBx1Q3I4Tg.png',
  '/assets/4PRmQjze0wUzC05yTTRTUw2KU.png'
];
