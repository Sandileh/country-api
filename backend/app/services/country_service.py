from app.data.countries import COUNTRIES
from app.models.country import Country
from app.models.country import CountryDetails


class CountryService:

    async def get_countries(self):

        return [
            Country(
                name=country["name"],
                flag=country["flag"]
            )
            for country in COUNTRIES
        ]

    async def get_country_details(
        self,
        name: str
    ):

        country = next(
            (
                c
                for c in COUNTRIES
                if c["name"].lower()
                == name.lower()
            ),
            None
        )

        if not country:
            return None

        return CountryDetails(
            name=country["name"],
            population=country["population"],
            capital=country["capital"],
            flag=country["flag"]
        )