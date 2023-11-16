using Votereum.Models;

namespace Votereum.Data
{
    public static class Generator
    {
        public static Random random = new Random();

        public static List<string> MaleFirstNames = new List<string>
        {
            "Adam", "Piotr", "Kamil", "Daniel", "Filip", "Grzegorz", "Przemysław", "Jan", "Jacek", "Krzysztof",
            "Łukasz", "Marcin", "Michał", "Paweł", "Robert", "Tomasz", "Wojciech", "Andrzej", "Maciej", "Mateusz",
            "Rafał"
        };

        public static List<string> FemaleFirstNames = new List<string>
        {
            "Alicja", "Anna", "Dagmara", "Beata", "Dorota", "Elżbieta", "Emilia", "Hanna", "Iwona", "Joanna",
            "Katarzyna", "Łucja", "Magdalena", "Monika", "Renata", "Teresa", "Urszula", "Martyna", "Żaneta",
            "Ewa", "Kinga", "Natalia", "Kamila", "Karolina"
        };

        public static List<string> LastNamesFemale = new List<string>
        {
            "Nowak", "Kowalska", "Wiśniewska", "Dąbrowska", "Lewandowska", "Kowalczyk", "Zielińska", "Szymańska", "Wójcik",
            "Kamińska", "Kowal", "Mazur", "Jankowska", "Kwiatkowska", "Wojciechowska", "Krawczyk", "Kaczmarek", "Piotrowska",
            "Grabowska", "Zając", "Kwiecień", "Wróbel", "Marciniak", "Świątek", "Wieczorek", "Urbańska", "Gajos", "Duda",
            "Kaczyńska", "Pawłowska", "Woźniak", "Kaczmarek", "Witkowska", "Nowakowska", "Król", "Malinowska", "Dudek", "Zawisza",
            "Kaczmarczyk", "Górecka", "Sikora", "Sobczyk", "Błaszczyk", "Wesołowska", "Sadowska", "Zawisza", "Kowalscy", "Wiśniewscy"
        };

        public static List<string> LastNamesMale = new List<string>
        {
            "Nowak", "Kowalski", "Wiśniewski", "Dąbrowski", "Lewandowski", "Kowalczyk", "Zieliński", "Szymański", "Wójcik",
            "Kamiński", "Kowal", "Mazur", "Jankowski", "Kwiatkowski", "Wojciechowski", "Krawczyk", "Kaczmarek", "Piotrowski",
            "Grabowski", "Zając", "Kwiecień", "Wróbel", "Marciniak", "Świątek", "Wieczorek", "Urbański", "Gajos", "Duda",
            "Kaczyński", "Pawłowski", "Woźniak", "Kaczmarek", "Witkowski", "Nowakowski", "Król", "Malinowski", "Dudek", "Kowalscy", "Wiśniewscy"
        };

        public static string GenerateRandomFirstName(string gender)
        {
            List<string> availableFirstNames = gender == "Male" ? MaleFirstNames : FemaleFirstNames;
            int index = random.Next(availableFirstNames.Count);
            return availableFirstNames[index];
        }

        public static string GenerateRandomLastName(string gender)
        {
            List<string> availableLastNames = gender == "Male" ? LastNamesMale : LastNamesFemale;
            int index = random.Next(availableLastNames.Count);
            return availableLastNames[index];
        }

        public static string GenerateRandomPesel()
        {
            string year = random.Next(30, 99).ToString("D2");
            string month = random.Next(1, 12).ToString("D2");
            string day = random.Next(1, 28).ToString("D2");
            string number = random.Next(0, 9999).ToString("D4");

            string pesel = year + month + day + number;

            int[] weights = { 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 };
            int controlSum = 0;

            for (int i = 0; i < 10; i++)
            {
                controlSum += (pesel[i] - '0') * weights[i];
            }

            controlSum = (10 - (controlSum % 10)) % 10;

            return pesel + controlSum;
        }

        public static List<User> GenerateEnvoys(int count)
        {
            //int count = 460;
            List<User> users = new List<User>();
            for (int i = 0; i < count; i++)
            {
                string gender = GenerateRandomGender();
                string firstName = GenerateRandomFirstName(gender);
                string lastName = GenerateRandomLastName(gender);
                string pesel;
                do
                {
                    pesel = GenerateRandomPesel();
                }
                while (users.Exists(user => user.Pesel == pesel));
                var newUser = new User
                {
                    Name = firstName,
                    Surname = lastName,
                    Pesel = pesel,
                    Password = "Envoy123#",
                    IDCardNumber = "USR 12345",
                    RoleId = 3,
                    IsVerified = true,
                    IsEnvoy = true
                };
                newUser.PasswordHash();
                users.Add(newUser);
            }

            return users;
        }

        public static string GenerateRandomGender()
        {
            return random.Next(2) == 0 ? "Male" : "Female";
        }
    }
}
