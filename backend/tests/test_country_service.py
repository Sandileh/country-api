import pytest

from app.services.country_service import CountryService


@pytest.mark.asyncio
async def test_get_countries():

    service = CountryService()

    countries = await service.get_countries()

    assert len(countries) > 0
    assert countries[0].name is not None


@pytest.mark.asyncio
async def test_get_country_details():

    service = CountryService()

    country = await service.get_country_details(
        "South Africa"
    )

    assert country.name == "South Africa"
    assert country.capital == "Pretoria"