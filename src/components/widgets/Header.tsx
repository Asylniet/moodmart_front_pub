'use client'
import Image from 'next/image'
import styles from '@/app/ui/home.module.css'
import burgerStyles from '@/app/ui/BurgerMenu.module.css'
import logo from '../../../public/moodmart.svg'
import logoMobile from './../../../public/moodmart-mobile.svg'
import { SearchIcon } from '@/components/shared/icons/searchIcon'
import { FavoriteIcon } from '@/components/shared/icons/favoriteIcon'
import { ProfileIcon } from '@/components/shared/icons/profileIcon'
import { CartIcon } from '@/components/shared/icons/cartIcon'
import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { SearchArea } from './SearchArea'
import { usePathname } from 'next/navigation'
import { BurgerDropdownMenu } from '../shared/BurgerDropdownMenu'
import { CatalogArea } from './CatalogArea'
import Link from 'next/link'
import { Button } from '@nextui-org/react'
import { Category } from '@/core/type/category.type'

type HeaderProps = {
  categories: Category[]
}

export default function Header({ categories }: HeaderProps) {
  const pathname = usePathname()
  const [isTransparent, setIsTransparent] = useState(true)
  const [showSearch, setShowSearch] = useState(false)
  const [showBurgerMenu, setShowBurgerMenu] = useState(false)
  const [showCatalogArea, _setShowCatalogArea] = useState(false)

  const setShowCatalogArea = (value: boolean) => {
    if (typeof window !== 'undefined') {
      if (value) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = 'auto'
      }
    }
    _setShowCatalogArea(value)
  }

  const [isCatalogHovered, setIsCatalogHovered] = useState(false)
  const [isNavbarHovered, setIsNavbarHovered] = useState(false)

  const toggleSearch = () => {
    setShowSearch(!showSearch)
    if (!showSearch) {
      setShowBurgerMenu(false)
      setShowCatalogArea(false)
      setIsTransparent(false)
    }
  }

  const toggleBurgerMenu = () => {
    setShowBurgerMenu(!showBurgerMenu)
    if (!showBurgerMenu) {
      setShowSearch(false)
      setIsTransparent(false)
    }
  }

  const handleCatalogHover = (isHovered: boolean) => {
    setIsCatalogHovered(isHovered)
    if (isHovered) {
      setShowCatalogArea(true)
      setShowSearch(false)
      setShowBurgerMenu(false)
      setIsTransparent(false)
    } else if (!isNavbarHovered) {
      setShowCatalogArea(false)
    }
  }

  const handleNavbarHover = (isHovered: boolean) => {
    setIsNavbarHovered(isHovered)
    if (!isHovered && !isCatalogHovered) {
      setShowCatalogArea(false)
    }
  }

  const closeAllMenus = useCallback(() => {
    setShowSearch(false)
    setShowBurgerMenu(false)
    setShowCatalogArea(false)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      if (
        !showSearch &&
        !showBurgerMenu &&
        (pathname.length === 1 ||
          pathname.startsWith('/catalog') ||
          pathname.startsWith('/#'))
      ) {
        setIsTransparent(scrollTop === 0)
      } else {
        closeAllMenus()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [showSearch, showBurgerMenu, showCatalogArea, pathname, closeAllMenus])

  useEffect(() => {
    setIsTransparent(
      (pathname.length === 1 ||
        pathname.startsWith('/catalog') ||
        pathname.startsWith('/#')) &&
        !showSearch &&
        !showBurgerMenu &&
        !showCatalogArea,
    )
    if (showSearch) {
      setShowBurgerMenu(false)
      setShowCatalogArea(false)
    }
    if (showBurgerMenu) {
      setShowSearch(false)
      setShowCatalogArea(false)
    }
    if (showCatalogArea) {
      setShowSearch(false)
      setShowBurgerMenu(false)
    }
  }, [pathname, showBurgerMenu, showCatalogArea, showSearch])

  useEffect(() => {
    setShowBurgerMenu(false)
    setShowCatalogArea(false)
    setShowSearch(false)
  }, [pathname])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setShowBurgerMenu(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      {showBurgerMenu && (
        <div
          className={styles.overlay}
          onClick={() => setShowBurgerMenu(false)}
        />
      )}
      <header
        className={`w-full fixed top-0 left-0 z-50 transition duration-300 ease-in-out bg-white/80 backdrop-blur max-h-[calc(100vh-20px)] overflow-y-scroll`}
      >
        <div className="max-w-screen-4xl mx-auto pt-2 pb-2 px-2 md:pb-4 md:px-2 lg:px-6 xl:px-12">
          <div
            className={`${styles.mobileHeader} flex justify-between items-center md:hidden`}
          >
            <div className="flex items-center space-x-4">
              <Button isIconOnly className="group" onClick={toggleBurgerMenu}>
                <div className={burgerStyles['burger-container']}>
                  <div
                    className={`${burgerStyles.burger} ${showBurgerMenu ? burgerStyles.active : ''}`}
                  />
                </div>
              </Button>
              <Button isIconOnly className="group" onClick={toggleSearch}>
                <SearchIcon
                  color="black"
                  className="transition-colors group-hover:fill-primary"
                />
              </Button>
            </div>
            <Link href={'/'}>
              <Image
                src={logoMobile}
                alt="MoodMart Logo"
                width={18 * 1.5}
                height={28 * 1.5}
                className="cursor-pointer"
              />
            </Link>
            <div className="flex items-center space-x-4">
              <Link href={'/favorite'}>
                <Button isIconOnly className="group">
                  <FavoriteIcon
                    color="black"
                    className="transition-colors group-hover:fill-primary"
                  />
                </Button>
              </Link>
              <Link href={'/cart'}>
                <Button isIconOnly className="group">
                  <CartIcon
                    color="black"
                    className="transition-colors group-hover:fill-primary"
                  />
                </Button>
              </Link>
            </div>
          </div>
          <div
            className={`${styles.desktopHeader} hidden md:flex justify-between items-center`}
          >
            <Link href={'/'} className="block min-w-16">
              <Image
                src={logo}
                alt="MoodMart Logo"
                className="cursor-pointer md:w-[60px] md:h-8 lg:w-[100px] lg:h-[53px] block"
              />
            </Link>
            <nav
              className={`${styles.navbar} w-full flex gap-2 justify-between mx-5 max-w-screen-lg font-medium whitespace-nowrap`}
            >
              <Link
                href="/catalog"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleCatalogHover(true)}
                onMouseLeave={() => handleCatalogHover(false)}
              >
                каталог
              </Link>
              <Link
                href="/brands"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                бренды
              </Link>
              <Link
                href="/catalog?is_new=1"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                новинки
              </Link>
              <Link
                href="/promos"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                акции
              </Link>
              <Link
                href="/gift"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                подарочные карты
              </Link>
              <Link
                href="/branches"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                магазины и контакты
              </Link>
              <Link
                href="/delivery"
                className="transition-colors text-lg md:text-sm lg:text-lg hover:text-primary"
                onMouseEnter={() => handleNavbarHover(true)}
                onMouseLeave={() => handleNavbarHover(false)}
              >
                доставка
              </Link>
            </nav>
            <ul className={`${styles.controls} flex items-center`}>
              <li>
                <Button isIconOnly className="group" onClick={toggleSearch}>
                  <SearchIcon
                    color="black"
                    className="transition-colors w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 group-hover:fill-primary"
                  />
                </Button>
              </li>
              <li>
                <Link href="/favorite">
                  <Button isIconOnly className="group">
                    <FavoriteIcon
                      color="black"
                      className="transition-colors w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 group-hover:fill-primary"
                    />
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/profile">
                  <Button isIconOnly className="group">
                    <ProfileIcon
                      color="black"
                      className="transition-colors w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 group-hover:stroke-primary"
                    />
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/cart">
                  <Button isIconOnly className="group">
                    <CartIcon
                      color="black"
                      className="transition-colors w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 group-hover:fill-primary"
                    />
                  </Button>
                </Link>
              </li>
            </ul>
          </div>
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: showSearch ? 'auto' : 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ ease: 'easeInOut', duration: 0.5 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="mt-4 flex justify-center items-center pb-3">
              <SearchArea />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: showBurgerMenu ? 'auto' : 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ ease: 'easeInOut', duration: 0.5 }}
            style={{ overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mt-4 flex justify-start items-center pb-3">
              <BurgerDropdownMenu />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: showCatalogArea ? 'auto' : 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ ease: 'easeInOut', duration: 0.5 }}
            style={{ overflow: 'hidden' }}
            onMouseEnter={() => handleCatalogHover(true)}
            onMouseLeave={() => handleCatalogHover(false)}
          >
            <div className="mt-4 flex justify-start items-center pb-3">
              <CatalogArea
                key={`showCatalogArea-${showCatalogArea}`}
                categories={categories}
                onClick={() => setShowCatalogArea(false)}
              />
            </div>
          </motion.div>
        </div>
      </header>
    </>
  )
}
