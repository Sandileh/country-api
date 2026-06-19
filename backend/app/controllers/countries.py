from typing import List

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from app.models.country import Country
from app.models.country import CountryDetails
from app.services.country_service import CountryService

router = APIRouter(
    tags=["Countries"]
)


def get_country_service():
    return CountryService()


@router.get(
    "/countries",
    response_model=List[Country]
)
async def get_countries(
    service: CountryService = Depends(
        get_country_service
    )
):
    return await service.get_countries()


@router.get(
    "/countries/{name}",
    response_model=CountryDetails
)
async def get_country(
    name: str,
    service: CountryService = Depends(
        get_country_service
    )
):

    country = await service.get_country_details(
        name
    )

    if not country:
        raise HTTPException(
            status_code=404,
            detail="Country not found"
        )

    return country