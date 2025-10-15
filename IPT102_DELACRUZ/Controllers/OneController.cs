using Microsoft.AspNetCore.Mvc;

namespace IPT102_DELACRUZ.Controllers
{
    public class OneController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult ViewDashboard() {
            return View("Views/Act/Dashboard.cshtml");
        }

        public IActionResult ViewIwanna() {
            return View("Views/Act/Iwanna.cshtml");
        }


        public IActionResult ViewBawat() {
            return View("Views/Act/Bawat.cshtml");
        }


        public IActionResult ViewBuwan()
        {
            return View("Views/Act/Buwan.cshtml");
        }

        public IActionResult ViewDemonyo() { 
            return View("Views/Act/Demonyo.cshtml");
        }



        public IActionResult ViewIkawLang() { 
        
            return View("Views/Act/IkawLang.cshtml");

        }


        public IActionResult ViewMulto() {
            return View("Views/Act/Multo.cshtml");
        }

        public IActionResult ViewSkills() {
            return View("Views/Act/Skills.cshtml");
        }

        public IActionResult ViewPersonality() {
            return View("Views/Act/Personality.cshtml");
        }

        public IActionResult ViewBenefits() {
            return View("Views/Act/Benefits.cshtml");
        }
    }
}
